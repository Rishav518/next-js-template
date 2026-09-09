import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LoginForm } from '@/components/auth/login-form';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';
import { seedCredentials } from '@/server/db';

export const metadata = buildMetadata({
  title: 'Sign in',
  description: 'Sign in to your account.',
  pathname: routes.login,
});

export default function LoginPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Enter your credentials to access your account.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <LoginForm />

        {/* Seeded accounts, shown only in development. Delete this block once
            you have wired up a real database. */}
        {process.env.NODE_ENV === 'development' ? (
          <div className="text-muted-foreground rounded-md border border-dashed p-3 text-xs">
            <p className="text-foreground mb-1 font-medium">Seeded accounts</p>
            <p className="font-mono">
              {seedCredentials.admin.email} / {seedCredentials.admin.password}{' '}
              <span className="font-sans">(admin)</span>
            </p>
            <p className="font-mono">
              {seedCredentials.user.email} / {seedCredentials.user.password}{' '}
              <span className="font-sans">(user)</span>
            </p>
          </div>
        ) : null}
      </CardContent>

      <CardFooter className="text-muted-foreground justify-center text-sm">
        No account?{' '}
        <Link
          href={routes.register}
          className="text-foreground ml-1 font-medium underline-offset-4 hover:underline"
        >
          Create one
        </Link>
      </CardFooter>
    </Card>
  );
}
