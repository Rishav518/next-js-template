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
      <CardContent>
        <LoginForm />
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
