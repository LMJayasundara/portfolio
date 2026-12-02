'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { client } from '@/lib/amplify-client';

const formSchema = z.object({
  firstName: z.string().min(1, { message: 'This field is required' }),
  lastName: z.string().min(1, { message: 'This field is required' }),
  email: z.string().email({
    message: 'Please enter a valid email address',
  }),
  message: z.string().min(1, { message: 'This field is required' }).max(500),
});

const defaultValues: z.infer<typeof formSchema> = {
  firstName: '',
  lastName: '',
  email: '',
  message: '',
};

// Every field reserves one 20px message row, so errors never shift the layout.
function FieldMessage() {
  return (
    <div className="min-h-5">
      <FormMessage className="text-[13px] leading-5" />
    </div>
  );
}

export default function ContactForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: 'onTouched',
  });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setSubmitting(true);

      const { data, errors } = await client.queries.sendContactEmail({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        message: values.message,
      });

      if (errors && errors.length > 0) {
        console.error(errors);
        toast.error('Something went wrong while sending your message.');
        return;
      }

      if (!data?.success) {
        toast.error(data?.message ?? 'Failed to send your message. Please try again.');
        return;
      }

      toast.success('Message sent!', {
        description: data.message,
      });
      form.reset(defaultValues);
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="w-full gap-0 py-0">
      <CardHeader className="border-b px-6 py-5 [.border-b]:pb-5">
        <CardDescription>
          Please, fill out the form below and I&apos;ll get back to you as soon as possible.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <Form {...form}>
          <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-1">
            <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First name</FormLabel>
                    <FormControl>
                      <Input autoComplete="given-name" {...field} />
                    </FormControl>
                    <FieldMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last name</FormLabel>
                    <FormControl>
                      <Input autoComplete="family-name" {...field} />
                    </FormControl>
                    <FieldMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      {...field}
                    />
                  </FormControl>
                  <FieldMessage />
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
                    <Textarea maxLength={500} className="resize-y" {...field} />
                  </FormControl>
                  <FieldMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={submitting}>
                {!submitting && <Send />}
                {submitting ? 'Sending…' : 'Send message'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
