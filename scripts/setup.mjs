#!/usr/bin/env node
/**
 * Reshape this template into one project.
 *
 *   npm run setup                 pick a shape interactively
 *   npm run setup:static          non-interactive
 *   npm run setup -- --dry-run    print the plan and change nothing
 *   npm run setup -- --yes        skip the confirmation
 *   npm run setup -- --install    run `npm install` afterwards
 *   npm run setup -- --force      proceed even with uncommitted changes
 *
 * The work is deliberately destructive — that is the point. It adds the files a
 * shape needs, deletes the ones it does not, and removes itself when it is
 * done. `git` is the undo button, which is why it refuses to run on a dirty
 * tree unless told otherwise.
 */

import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { dirname, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import { MODES, PRESET_ROOT, SETUP_FILES, SETUP_SCRIPTS } from './modes.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

const useColor =
  process.stdout.isTTY && !process.env.NO_COLOR && process.env.TERM !== 'dumb';

const ESC = '\u001B[';
const paint = (code, text) =>
  useColor ? `${ESC}${code}m${text}${ESC}0m` : text;

const bold = (text) => paint('1', text);
const dim = (text) => paint('2', text);
const red = (text) => paint('31', text);
const green = (text) => paint('32', text);
const yellow = (text) => paint('33', text);
const cyan = (text) => paint('36', text);

const log = (message = '') => console.log(message);

function fail(message, hint) {
  log(`\n${red('✗')} ${message}`);
  if (hint) log(`  ${dim(hint)}`);
  log();
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Arguments
// ---------------------------------------------------------------------------

function parseArgs(argv) {
  const flags = new Set();
  let mode;

  for (const arg of argv) {
    if (arg.startsWith('--')) {
      flags.add(arg.slice(2));
    } else if (!mode) {
      mode = arg;
    }
  }

  const unknown = [...flags].filter(
    (flag) => !['dry-run', 'yes', 'install', 'force', 'help'].includes(flag)
  );
  if (unknown.length) {
    fail(
      `Unknown option${unknown.length > 1 ? 's' : ''}: ${unknown.map((f) => `--${f}`).join(', ')}`,
      'Run `npm run setup -- --help` for the full list.'
    );
  }

  return {
    mode,
    dryRun: flags.has('dry-run'),
    yes: flags.has('yes'),
    install: flags.has('install'),
    force: flags.has('force'),
    help: flags.has('help'),
  };
}

function printHelp() {
  log(`
${bold('npm run setup')} — reshape this template into one project

${bold('Usage')}
  npm run setup [mode] [options]

${bold('Modes')}`);
  for (const [id, mode] of Object.entries(MODES)) {
    log(`  ${cyan(id.padEnd(10))} ${mode.summary}`);
  }
  log(`
${bold('Options')}
  --dry-run   Print the plan without touching a file
  --yes       Skip the confirmation prompt
  --install   Run \`npm install\` after pruning dependencies
  --force     Proceed even with uncommitted changes
  --help      Show this
`);
}

// ---------------------------------------------------------------------------
// Filesystem helpers
// ---------------------------------------------------------------------------

/** Every file under `dir`, as paths relative to it, using forward slashes. */
function walk(dir, base = dir) {
  const output = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      output.push(...walk(full, base));
    } else {
      output.push(relative(base, full).split(sep).join(posix.sep));
    }
  }
  return output;
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function writeJson(path, value) {
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
}

/**
 * Delete a path, tolerating Windows file locks.
 *
 * On Windows an open handle — an editor, a file watcher, antivirus — makes
 * `rmdir` fail with ENOTEMPTY, EPERM or EBUSY. `maxRetries` clears the
 * transient cases. A handle that simply stays open cannot be beaten, so this
 * reports failure instead of throwing and lets the caller carry on.
 *
 * Returns `true` when the path is gone.
 */
function removePath(path) {
  try {
    rmSync(path, {
      recursive: true,
      force: true,
      maxRetries: 10,
      retryDelay: 100,
    });
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Git safety
// ---------------------------------------------------------------------------

function gitStatus() {
  try {
    const output = execFileSync('git', ['status', '--porcelain'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return { isRepo: true, dirty: output.trim().length > 0 };
  } catch {
    return { isRepo: false, dirty: false };
  }
}

// ---------------------------------------------------------------------------
// Planning
// ---------------------------------------------------------------------------

function buildPlan(modeId) {
  const mode = MODES[modeId];
  const add = new Map(); // destination -> source
  const missingPresets = [];

  for (const preset of mode.presets) {
    const presetDir = join(ROOT, PRESET_ROOT, preset);
    if (!existsSync(presetDir)) {
      missingPresets.push(preset);
      continue;
    }
    for (const file of walk(presetDir)) {
      // Later presets overwrite earlier ones.
      add.set(file, join(presetDir, file));
    }
  }

  if (missingPresets.length) {
    fail(
      `Missing preset director${missingPresets.length > 1 ? 'ies' : 'y'}: ${missingPresets.join(', ')}`,
      `Expected under ${PRESET_ROOT}/. Has setup already been run?`
    );
  }

  const overwrites = [...add.keys()].filter((file) =>
    existsSync(join(ROOT, file))
  );

  const removeFiles = [
    ...mode.removeFiles.filter((file) => existsSync(join(ROOT, file))),
    PRESET_ROOT,
    ...SETUP_FILES,
  ];

  const pkg = readJson(join(ROOT, 'package.json'));
  const removeDeps = mode.removeDependencies.filter(
    (name) => name in (pkg.dependencies ?? {})
  );

  return { mode, modeId, add, overwrites, removeFiles, removeDeps };
}

function printPlan(plan) {
  const { mode, modeId, add, overwrites, removeFiles, removeDeps } = plan;

  log();
  log(`  ${bold(mode.label)} ${dim(`(${modeId})`)}`);
  log(`  ${dim(mode.summary)}`);
  log();

  const added = [...add.keys()].filter((file) => !overwrites.includes(file));

  log(`  ${green(`+ ${added.length} file(s) added`)}`);
  for (const file of added.sort()) log(`    ${dim(file)}`);

  if (overwrites.length) {
    log();
    log(`  ${yellow(`~ ${overwrites.length} file(s) replaced`)}`);
    for (const file of overwrites.sort()) log(`    ${dim(file)}`);
  }

  log();
  log(`  ${red(`- ${removeFiles.length} path(s) deleted`)}`);
  for (const file of removeFiles) log(`    ${dim(file)}`);

  if (removeDeps.length) {
    log();
    log(`  ${red(`- ${removeDeps.length} dependenc(y/ies) removed`)}`);
    for (const name of removeDeps) log(`    ${dim(name)}`);
  }

  log();
  log(`  ${dim('package.json: setup scripts removed')}`);
  log(`  ${dim('README.md: sections for the other shapes removed')}`);
  if (mode.envSecrets.length) {
    log(
      `  ${dim(`.env.local: created with a generated ${mode.envSecrets.join(', ')}`)}`
    );
  }
  log();
}

// ---------------------------------------------------------------------------
// Apply
// ---------------------------------------------------------------------------

function applyFiles(plan) {
  for (const [destination, source] of plan.add) {
    const target = join(ROOT, destination);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(source, target);
  }
}

/**
 * Delete what the shape does not need. Runs *after* every file has been
 * written, so a locked directory can never leave the project half-migrated —
 * the worst case is a leftover folder to remove by hand.
 *
 * Returns the paths that survived.
 */
function applyRemovals(plan) {
  const stubborn = [];

  for (const file of plan.removeFiles) {
    const target = join(ROOT, file);
    if (!existsSync(target)) continue;
    if (!removePath(target)) stubborn.push(file);
  }

  return stubborn;
}

function applyPackageJson(plan) {
  const path = join(ROOT, 'package.json');
  const pkg = readJson(path);

  for (const name of plan.removeDeps) delete pkg.dependencies[name];
  for (const name of SETUP_SCRIPTS) delete pkg.scripts[name];

  pkg.description = `${plan.mode.label} built with Next.js.`;

  writeJson(path, pkg);
}

/**
 * Strip the README sections belonging to the shapes that were not chosen.
 *
 * Sections are delimited by `<!-- mode:<id> -->` / `<!-- /mode:<id> -->`, so
 * one README can document all three shapes before setup and exactly one after.
 */
function applyReadme(plan) {
  const path = join(ROOT, 'README.md');
  if (!existsSync(path)) return;

  let content = readFileSync(path, 'utf8');

  for (const id of Object.keys(MODES)) {
    const pattern = new RegExp(
      `[ \\t]*<!--\\s*mode:${id}\\s*-->[\\s\\S]*?<!--\\s*/mode:${id}\\s*-->[ \\t]*\\n?`,
      'g'
    );
    content =
      id === plan.modeId
        ? content.replace(pattern, (block) =>
            block
              .replace(/[ \t]*<!--\s*mode:.*?-->[ \t]*\n?/, '')
              .replace(/[ \t]*<!--\s*\/mode:.*?-->[ \t]*\n?/, '')
          )
        : content.replace(pattern, '');
  }

  // Drop the "choose a shape" block, which no longer applies.
  content = content.replace(
    /[ \t]*<!--\s*setup-only\s*-->[\s\S]*?<!--\s*\/setup-only\s*-->[ \t]*\n?/g,
    ''
  );

  // Collapse the blank-line runs the removals leave behind.
  content = `${content.replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;

  writeFileSync(path, content);
}

/**
 * Seed `.env.local` from the shape's `.env.example`, filling in any secret it
 * declares. Without this, `fullstack` would not start until the user generated
 * a signing key by hand.
 */
function applyEnv(plan) {
  const examplePath = join(ROOT, '.env.example');
  const localPath = join(ROOT, '.env.local');

  if (!plan.mode.envSecrets.length) return null;
  if (existsSync(localPath)) return 'kept';
  if (!existsSync(examplePath)) return null;

  let content = readFileSync(examplePath, 'utf8');
  for (const key of plan.mode.envSecrets) {
    const secret = randomBytes(32).toString('base64url');
    const assignment = new RegExp(`^${key}=.*$`, 'm');
    content = assignment.test(content)
      ? content.replace(assignment, `${key}=${secret}`)
      : `${content}\n${key}=${secret}\n`;
  }

  writeFileSync(localPath, content);
  return 'created';
}

function runInstall() {
  log(`\n  ${dim('$ npm install')}`);
  execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['install'], {
    cwd: ROOT,
    stdio: 'inherit',
  });
}

// ---------------------------------------------------------------------------
// Prompts
// ---------------------------------------------------------------------------

async function ask(question, { fallback } = {}) {
  if (!process.stdin.isTTY) {
    if (fallback !== undefined) return fallback;
    fail(
      'This step needs an answer, but the terminal is not interactive.',
      'Pass the mode and --yes, e.g. `npm run setup:fullstack -- --yes`.'
    );
  }

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return (await rl.question(question)).trim();
  } finally {
    rl.close();
  }
}

async function chooseMode() {
  const ids = Object.keys(MODES);

  log(`\n  ${bold('Which shape should this project take?')}\n`);
  ids.forEach((id, index) => {
    log(
      `    ${cyan(String(index + 1))}. ${bold(MODES[id].label)} ${dim(`(${id})`)}`
    );
    log(`       ${dim(MODES[id].summary)}`);
  });
  log();

  const answer = await ask(`  Choose 1-${ids.length}: `);
  const byIndex = ids[Number.parseInt(answer, 10) - 1];
  const chosen = byIndex ?? (ids.includes(answer) ? answer : undefined);

  if (!chosen) fail(`"${answer}" is not one of: ${ids.join(', ')}`);
  return chosen;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  if (!existsSync(join(ROOT, PRESET_ROOT))) {
    fail(
      'No presets/ directory found.',
      'Setup has already run for this project — there is nothing left to choose.'
    );
  }

  if (args.mode && !(args.mode in MODES)) {
    fail(
      `Unknown mode "${args.mode}".`,
      `Choose one of: ${Object.keys(MODES).join(', ')}`
    );
  }

  const modeId = args.mode ?? (await chooseMode());
  const plan = buildPlan(modeId);

  printPlan(plan);

  if (args.dryRun) {
    log(`  ${cyan('Dry run')} — nothing was changed.\n`);
    return;
  }

  const git = gitStatus();
  if (git.dirty && !args.force) {
    fail(
      'You have uncommitted changes.',
      'Setup deletes files and cannot be undone except through git. Commit or stash first, or pass --force.'
    );
  }
  if (!git.isRepo && !args.force) {
    log(
      `  ${yellow('!')} Not a git repository, so there is no way to undo this.\n`
    );
  }

  if (!args.yes) {
    const answer = await ask(`  ${bold('Apply this?')} ${dim('[y/N]')} `);
    if (!/^y(es)?$/i.test(answer)) {
      log(`\n  Cancelled. Nothing was changed.\n`);
      return;
    }
  }

  applyFiles(plan);
  applyPackageJson(plan);
  applyReadme(plan);
  const envResult = applyEnv(plan);
  // Deleting last means a file lock costs you a stray directory, not a
  // project that is half one shape and half another.
  const stubborn = applyRemovals(plan);

  log(`\n  ${green('✓')} ${bold(plan.mode.label)} is set up.\n`);

  if (envResult === 'created') {
    log(`  ${green('✓')} Wrote .env.local with a generated signing key.`);
  } else if (envResult === 'kept') {
    log(
      `  ${yellow('!')} .env.local already existed and was left alone — check it against .env.example.`
    );
  }

  for (const note of plan.mode.notes) {
    log(`  ${dim('•')} ${note}`);
  }

  if (stubborn.length > 0) {
    log(
      `\n  ${yellow('!')} ${stubborn.length} path(s) could not be deleted — something has them open:`
    );
    for (const file of stubborn) log(`      ${dim(file)}`);
    log(
      `    ${dim('Usually your editor, a file watcher or antivirus holding a handle.')}`
    );
    log(`    ${dim('The rest of the setup finished — just remove them:')}`);
    log(`      ${cyan(`rm -rf ${stubborn.join(' ')}`)}`);
  }

  log(`\n  ${bold('Next')}`);
  if (plan.removeDeps.length) {
    if (args.install) {
      runInstall();
    } else {
      log(`    ${cyan('npm install')}   ${dim('prune the removed packages')}`);
    }
  }
  if (!plan.mode.envSecrets.length && existsSync(join(ROOT, '.env.example'))) {
    log(
      `    ${cyan('cp .env.example .env.local')}   ${dim('then fill it in')}`
    );
  }
  log(`    ${cyan('npm run dev')}`);
  log();
}

main().catch((error) => {
  fail(error.message, error.stack?.split('\n')[1]?.trim());
});
