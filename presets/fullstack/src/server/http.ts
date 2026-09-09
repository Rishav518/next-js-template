import { NextResponse } from 'next/server';
import { ZodError, type ZodType } from 'zod';

/**
 * Anything a route handler throws deliberately. `withRoute` turns it into a
 * JSON response with the right status.
 */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly code?: string,
    readonly details?: unknown
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export function json<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function created<T>(data: T) {
  return NextResponse.json(data, { status: 201 });
}

export function noContent() {
  return new NextResponse(null, { status: 204 });
}

/**
 * Parse and validate a JSON request body.
 *
 * A body is untrusted input: it may be absent, malformed, or hostile. This
 * turns all three into a 400 with field-level detail the client can render.
 */
export async function parseBody<T>(
  request: Request,
  schema: ZodType<T>
): Promise<T> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    throw new HttpError(
      400,
      'Request body must be valid JSON.',
      'INVALID_JSON'
    );
  }

  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new HttpError(
      400,
      'Validation failed.',
      'VALIDATION_ERROR',
      fieldErrors(result.error)
    );
  }
  return result.data;
}

/** Validate `?page=2&pageSize=10`-style query parameters. */
export function parseQuery<T>(request: Request, schema: ZodType<T>): T {
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const result = schema.safeParse(params);
  if (!result.success) {
    throw new HttpError(
      400,
      'Invalid query parameters.',
      'VALIDATION_ERROR',
      fieldErrors(result.error)
    );
  }
  return result.data;
}

function fieldErrors(error: ZodError): Record<string, string[]> {
  const output: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.') || '_';
    (output[key] ??= []).push(issue.message);
  }
  return output;
}

type Handler<TContext> = (
  request: Request,
  context: TContext
) => Promise<Response>;

/**
 * Wrap every route handler in this. It converts thrown errors into consistent
 * JSON and — crucially — never lets an unexpected error's message reach the
 * client, since stack traces and driver errors leak schema and file paths.
 */
export function withRoute<TContext>(handler: Handler<TContext>) {
  return async (request: Request, context: TContext): Promise<Response> => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error instanceof HttpError) {
        return NextResponse.json(
          { message: error.message, code: error.code, details: error.details },
          { status: error.status }
        );
      }

      // Zod errors that escaped a parse helper.
      if (error instanceof ZodError) {
        return NextResponse.json(
          {
            message: 'Validation failed.',
            code: 'VALIDATION_ERROR',
            details: fieldErrors(error),
          },
          { status: 400 }
        );
      }

      // `redirect()` and `notFound()` work by throwing; let them through.
      if (
        error &&
        typeof error === 'object' &&
        'digest' in error &&
        typeof error.digest === 'string' &&
        error.digest.startsWith('NEXT_')
      ) {
        throw error;
      }

      console.error('[api] unhandled error', error);
      return NextResponse.json(
        { message: 'Internal server error.', code: 'INTERNAL_ERROR' },
        { status: 500 }
      );
    }
  };
}
