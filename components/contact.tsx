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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { contactSchema, type ContactInput } from '@/lib/contact-schema';
import { sendContactEmail } from '@/app/contact/actions';

const defaultValues: ContactInput = {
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
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues,
    mode: 'onTouched',
  });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (values: ContactInput) => {
    try {
      setSubmitting(true);

      const data = await sendContactEmail(values);

      if (!data.success) {
        toast.error(data.message);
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
