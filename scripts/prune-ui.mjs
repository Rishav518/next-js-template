#!/usr/bin/env node
/**
 * Delete the UI primitives nothing imports.
 *
 *   npm run prune:ui                                list what is unused
 *   npm run prune:ui -- --yes                       delete it
 *   npm run prune:ui -- --drop-showcase --yes       remove the gallery first
 *
 * The template ships a broad set of `src/components/ui/*` so you can build
 * without stopping to install things. Once the shape of your app is settled,
 * most projects use maybe a third of them. This finds the rest.
 *
 * Any of them can be brought back at any time:
 *   npx shadcn@latest add <name>
 *
 * It resolves imports by reading source text, so a component reached only
 * through a computed path would look unused. Read the list before passing
 * --yes, and rely on `git` if you disagree with it afterwards.
 */

import {
  existsSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
} from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const UI_DIR = join(ROOT, 'src', 'components', 'ui');
const SCAN_DIR = join(ROOT, 'src');

/**
 * The component gallery imports every primitive by design, so while it exists
 * nothing can look unused. These are the two paths that make it up.
 */
const SHOWCASE_DIRS = [
  join(ROOT, 'src', 'app', 'components'),
  join(ROOT, 'src', 'components', 'showcase'),
];

const ESC = '\u001B[';
const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, text) =>
  useColor ? `${ESC}${code}m${text}${ESC}0m` : text;
const bold = (t) => paint('1', t);
const dim = (t) => paint('2', t);
const red = (t) => paint('31', t);
const green = (t) => paint('32', t);
const cyan = (t) => paint('36', t);

function sourceFiles(dir) {
  const output = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      output.push(...sourceFiles(full));
    } else if (/\.(tsx?|jsx?|mjs)$/.test(entry.name)) {
      output.push(full);
    }
  }
  return output;
}

function main() {
  const apply = process.argv.includes('--yes');
  const dropShowcase = process.argv.includes('--drop-showcase');

  const showcasePresent = SHOWCASE_DIRS.filter((dir) => existsSync(dir));

  if (showcasePresent.length > 0) {
    if (!dropShowcase) {
      // Answering here would be worse than not answering: the gallery imports
      // everything, so the honest result is always "nothing is unused".
      console.log(`
  ${bold('The component gallery is still present.')}

  It imports every primitive on purpose, so nothing would appear unused and
  deleting anything would break its build.

  ${dim('Remove the gallery, then prune:')}
    ${cyan('npm run prune:ui -- --drop-showcase --yes')}

  ${dim('Or delete it yourself and re-run:')}`);
      for (const dir of showcasePresent) {
        console.log(`    ${dim(relative(ROOT, dir).split(sep).join('/'))}`);
      }
      console.log();
      return;
    }

    if (apply) {
      for (const dir of showcasePresent) {
        rmSync(dir, { recursive: true, force: true });
        console.log(
          `  ${red('-')} ${dim(relative(ROOT, dir).split(sep).join('/'))}`
        );
      }
      // Two references outlive the files and would 404 if left behind.
      console.log(`
  ${bold('Two links still point at the deleted page:')}
    ${dim('src/config/routes.ts')}                   remove the components entry
    ${dim('src/components/layout/site-footer.tsx')}      remove the Components link
`);
    } else {
      console.log(
        `
  ${dim('--drop-showcase would delete:')} ${showcasePresent
    .map((dir) => relative(ROOT, dir).split(sep).join('/'))
    .join(', ')}`
      );
    }
  }

  try {
    statSync(UI_DIR);
  } catch {
    console.log(
      `\n  ${dim('No src/components/ui directory — nothing to do.')}\n`
    );
    return;
  }

  const components = readdirSync(UI_DIR)
    .filter((name) => name.endsWith('.tsx'))
    .map((name) => name.replace(/\.tsx$/, ''));

  // Read every source file once, skipping the ui directory itself so that a
  // primitive importing another primitive does not count as usage.
  const consumers = sourceFiles(SCAN_DIR)
    .filter((path) => !path.startsWith(UI_DIR + sep))
    .filter((path) => !SHOWCASE_DIRS.some((dir) => path.startsWith(dir + sep)))
    .map((path) => readFileSync(path, 'utf8'));

  const uiInternal = new Map(
    components.map((name) => [
      name,
      readFileSync(join(UI_DIR, `${name}.tsx`), 'utf8'),
    ])
  );

  const usedDirectly = new Set(
    components.filter((name) =>
      consumers.some((text) => text.includes(`@/components/ui/${name}`))
    )
  );

  // Keep anything a kept component depends on, transitively.
  const keep = new Set(usedDirectly);
  let changed = true;
  while (changed) {
    changed = false;
    for (const name of [...keep]) {
      const text = uiInternal.get(name) ?? '';
      for (const candidate of components) {
        if (
          !keep.has(candidate) &&
          text.includes(`@/components/ui/${candidate}`)
        ) {
          keep.add(candidate);
          changed = true;
        }
      }
    }
  }

  const unused = components.filter((name) => !keep.has(name)).sort();

  console.log();
  console.log(
    `  ${bold(`${keep.size} of ${components.length}`)} UI components are in use.`
  );

  if (unused.length === 0) {
    console.log(`\n  ${green('✓')} Nothing to prune.\n`);
    return;
  }

  console.log(`\n  ${red(`${unused.length} unused`)}`);
  for (const name of unused) {
    console.log(`    ${dim(`src/components/ui/${name}.tsx`)}`);
  }

  if (!apply) {
    console.log(
      `\n  ${cyan('npm run prune:ui -- --yes')} ${dim('to delete them')}\n`
    );
    return;
  }

  for (const name of unused) {
    rmSync(join(UI_DIR, `${name}.tsx`), { force: true });
  }

  console.log(`\n  ${green('✓')} Deleted ${unused.length} file(s).`);
  console.log(
    `  ${dim('Restore any of them with: npx shadcn@latest add <name>')}\n`
  );
}

main();
