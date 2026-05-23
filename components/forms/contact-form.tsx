"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Send, Loader2, MessageSquare } from "lucide-react";

import { contactSchema, type ContactFormValues } from "@/lib/schemas";
import { submitContact } from "@/app/actions";
import { useToast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    startTransition(async () => {
      const result = await submitContact(values);
      if (result.success) {
        setSuccess(true);
        reset();
      } else {
        toast({
          variant: "error",
          title: "Could not send message",
          description: result.message,
        });
      }
    });
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-navy/5 bg-ivory p-10 md:p-14 shadow-elegant text-center"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15">
          <CheckCircle2 className="h-8 w-8 text-gold-dark" strokeWidth={1.5} />
        </div>
        <h3 className="mt-6 font-display text-2xl md:text-3xl text-navy">
          Message received.
        </h3>
        <p className="mt-4 text-base text-navy/65 leading-relaxed max-w-md mx-auto">
          We&rsquo;ll get back to you within 24 hours. Looking forward to
          speaking with you.
        </p>
        <Button
          variant="outline"
          onClick={() => setSuccess(false)}
          className="mt-8"
        >
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-navy/5 bg-ivory p-6 md:p-10 shadow-elegant"
      noValidate
    >
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold/15 text-gold-dark">
          <MessageSquare className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <div>
          <h2 className="font-display text-2xl text-navy leading-none">
            Send us a message
          </h2>
          <p className="mt-1.5 text-sm text-navy/55">
            Our concierge will respond personally within 24 hours.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" htmlFor="c-name" error={errors.name?.message}>
          <Input
            id="c-name"
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>

        <Field label="Email" htmlFor="c-email" error={errors.email?.message}>
          <Input
            id="c-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>

        <Field
          label="Phone"
          htmlFor="c-phone"
          optional
          error={errors.phone?.message}
        >
          <Input
            id="c-phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            autoComplete="tel"
            {...register("phone")}
          />
        </Field>

        <Field label="Subject" htmlFor="c-subject" error={errors.subject?.message}>
          <Input
            id="c-subject"
            placeholder="How can we help?"
            aria-invalid={!!errors.subject}
            {...register("subject")}
          />
        </Field>

        <Field
          label="Message"
          htmlFor="c-message"
          error={errors.message?.message}
          className="md:col-span-2"
        >
          <Textarea
            id="c-message"
            rows={6}
            placeholder="Tell us a bit about what you're looking for…"
            aria-invalid={!!errors.message}
            {...register("message")}
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 border-t border-navy/5">
        <p className="text-xs text-navy/55 leading-relaxed">
          Your information is kept strictly confidential.
        </p>
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isPending}
          className="min-w-[180px]"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
  error,
  optional,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between">
        <Label htmlFor={htmlFor}>{label}</Label>
        {optional && <span className="text-xs text-navy/40">Optional</span>}
      </div>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-xs text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
