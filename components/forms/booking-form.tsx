"use client";

import { useState, useTransition } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Loader2,
} from "lucide-react";
import Link from "next/link";

import {
  bookingSchema,
  type BookingFormValues,
} from "@/lib/schemas";
import { allServices, doctors } from "@/lib/data";
import { submitBooking } from "@/app/actions";
import { useToast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BookingFormProps {
  defaultService?: string;
  defaultDoctor?: string;
}

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

function getMinDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export function BookingForm({
  defaultService,
  defaultDoctor,
}: BookingFormProps) {
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: defaultService ?? "",
      doctor: defaultDoctor ?? "",
      date: "",
      time: "",
      message: "",
      consent: false as unknown as true,
    },
  });

  const onSubmit = (values: BookingFormValues) => {
    startTransition(async () => {
      const result = await submitBooking(values);
      if (result.success) {
        setSuccess(true);
        reset();
      } else {
        toast({
          variant: "error",
          title: "Could not submit",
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
          <CheckCircle2
            className="h-8 w-8 text-gold-dark"
            strokeWidth={1.5}
          />
        </div>
        <h3 className="mt-6 font-display text-2xl md:text-3xl text-navy">
          Your request has been received.
        </h3>
        <p className="mt-4 text-base text-navy/65 leading-relaxed max-w-md mx-auto">
          Our concierge team will reach out within one business day to confirm
          your appointment and answer any questions.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => setSuccess(false)}
          >
            Submit another
          </Button>
          <Button asChild variant="gold">
            <Link href="/">
              Back to home
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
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
          <Sparkles className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <div>
          <h2 className="font-display text-2xl text-navy leading-none">
            Tell us about your visit
          </h2>
          <p className="mt-1.5 text-sm text-navy/55">
            All fields are confidential. Initial consultations are complimentary.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message}>
          <Input
            id="name"
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>

        <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>

        <Field
          label="Preferred service"
          htmlFor="service"
          error={errors.service?.message}
        >
          <Controller
            name="service"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="service" aria-invalid={!!errors.service}>
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {allServices.map((s) => (
                    <SelectItem key={s.slug} value={s.slug}>
                      {s.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>

        <Field
          label="Preferred doctor"
          htmlFor="doctor"
          optional
          error={errors.doctor?.message}
        >
          <Controller
            name="doctor"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="doctor">
                  <SelectValue placeholder="No preference" />
                </SelectTrigger>
                <SelectContent>
                  {doctors.map((d) => (
                    <SelectItem key={d.slug} value={d.slug}>
                      {d.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>

        <Field
          label="Preferred date"
          htmlFor="date"
          error={errors.date?.message}
        >
          <Input
            id="date"
            type="date"
            min={getMinDate()}
            aria-invalid={!!errors.date}
            {...register("date")}
          />
        </Field>

        <Field
          label="Preferred time"
          htmlFor="time"
          error={errors.time?.message}
          className="md:col-span-2"
        >
          <Controller
            name="time"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="time" aria-invalid={!!errors.time}>
                  <SelectValue placeholder="Select a time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>

        <Field
          label="Anything we should know?"
          htmlFor="message"
          optional
          error={errors.message?.message}
          className="md:col-span-2"
        >
          <Textarea
            id="message"
            rows={4}
            placeholder="Tell us about any concerns, preferences, or questions…"
            {...register("message")}
          />
        </Field>

        <div className="md:col-span-2">
          <Controller
            name="consent"
            control={control}
            render={({ field }) => (
              <Checkbox
                checked={!!field.value}
                onChange={(e) =>
                  field.onChange(e.target.checked as unknown as true)
                }
                label={
                  <>
                    I agree to be contacted by Lumière Clinic regarding my
                    appointment. View our{" "}
                    <Link
                      href="/privacy"
                      className="underline underline-offset-2 hover:text-navy"
                    >
                      privacy policy
                    </Link>
                    .
                  </>
                }
              />
            )}
          />
          <AnimatePresence>
            {errors.consent?.message && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 text-xs text-red-600"
              >
                {errors.consent.message as string}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 border-t border-navy/5">
        <p className="text-xs text-navy/55 leading-relaxed">
          By submitting, you acknowledge our care policies. We respond within 24
          hours, Monday–Saturday.
        </p>
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isPending}
          className="min-w-[200px]"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              <Calendar className="h-4 w-4" />
              Request Appointment
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

/* ------------ helper ------------- */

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
        {optional && (
          <span className="text-xs text-navy/40">Optional</span>
        )}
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
