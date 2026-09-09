import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RegisterForm } from '@/components/auth/register-form';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Create an account',
  description: 'Create a new account.',
  pathname: routes.register,
});

export default function RegisterPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>It takes less than a minute.</CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm />
      </CardContent>
      <CardFooter className="text-muted-foreground justify-center text-sm">
        Already registered?{' '}
        <Link
          href={routes.login}
          className="text-foreground ml-1 font-medium underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </CardFooter>
    </Card>
  );
}
