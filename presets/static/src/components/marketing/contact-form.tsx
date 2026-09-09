'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { env } from '@/config/env';
import { siteConfig } from '@/config/site';

const contactSchema = z.object({
  name: z.string().min(2, 'Tell us your name.'),
  email: z.email('Enter a valid email address.'),
  message: z.string().min(10, 'A little more detail, please.'),
});

type ContactInput = z.infer<typeof contactSchema>;

export function ContactForm() {
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  const endpoint = env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  const onSubmit = async (values: ContactInput) => {
    // A static export has no server of its own, so submissions must go
    // somewhere else. Set NEXT_PUBLIC_CONTACT_ENDPOINT to a form service
    // (Formspree, Basin, …) or your own serverless function.
    if (!endpoint) {
      toast.error('No contact endpoint configured.', {
        description: `Set NEXT_PUBLIC_CONTACT_ENDPOINT, or email ${siteConfig.contactEmail} directly.`,
      });
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) throw new Error(`Endpoint returned ${response.status}`);

      form.reset();
      toast.success('Message sent.', {
        description: 'We will get back to you shortly.',
      });
    } catch {
      toast.error('Could not send your message.', {
        description: `Please email ${siteConfig.contactEmail} instead.`,
      });
    }
  };

  const { isSubmitting } = form.formState;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input autoComplete="name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea rows={5} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Spinner className="size-4" /> : null}
          Send message
        </Button>
      </form>
    </Form>
  );
}
