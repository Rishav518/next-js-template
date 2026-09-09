'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { toErrorMessage } from '@/lib/api';
import { postsService } from '@/services/posts.service';

const formSchema = z.object({
  title: z.string().min(3, 'Give it a title of at least 3 characters.'),
  body: z.string().min(1, 'Write something.'),
  published: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

export function CreatePostForm() {
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: '', body: '', published: false },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await postsService.create(values);
      form.reset();
      // The list above is server-rendered, so ask the server for fresh markup
      // rather than duplicating the new row in client state.
      router.refresh();
      toast.success('Post created.');
    } catch (error) {
      toast.error(toErrorMessage(error));
    }
  };

  const { isSubmitting } = form.formState;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">New post</CardTitle>
        <CardDescription>
          Posts to <code className="font-mono">/api/posts</code>, then refreshes
          the server-rendered list below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Something worth reading" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="body"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Body</FormLabel>
                  <FormControl>
                    <Textarea rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="published"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-lg border p-3">
                  <FormLabel className="mb-0">Publish immediately</FormLabel>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Spinner className="size-4" /> : null}
              Create post
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
