"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { primaryButton } from "@/components/ui/button";
import {
  FormError,
  FormSuccess,
  showErrors,
  TextAreaField,
  TextField,
  useFormWords,
} from "@/components/ui/form-field";
import type { MessageFormData } from "@/content/types";
import { cn } from "@/lib/cn";
import { submitForm } from "@/lib/submit-form";
import { useReloadDraft } from "@/lib/use-reload-draft";

type Field = "name" | "email" | "company" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = { name: "", email: "", company: "", message: "" };

function validate(v: Values, copy: MessageFormData) {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = copy.errors.name;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.trim())) errors.email = copy.errors.email;
  if (copy.fields.company && !v.company.trim()) errors.company = copy.errors.company;
  if (!v.message.trim()) errors.message = copy.errors.message;
  else if (v.message.trim().length < 12) errors.message = copy.errors.messageShort;
  return errors;
}

/**
 * Formulir pesan yang dikirim sebagai email ke tim (`submitForm`), tanpa jadwal: "Request a Feature" di Guide dan
 * "Talk to Us" di Enterprise. Bila gagal terkirim, isian tetap ada di formulir.
 */
export function MessageForm({ copy }: { copy: MessageFormData }) {
  const { sending } = useFormWords();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  useReloadDraft(`${copy.type}-draft`, state === "done" || values === EMPTY ? null : values, setValues);

  const set = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values, copy);
    if (Object.keys(found).length) return showErrors(event.currentTarget, () => setErrors(found));

    setState("sending");
    const name = values.name.trim();
    const email = values.email.trim();
    const company = values.company.trim();
    const ok = await submitForm(
      copy.source,
      { type: copy.type, name, email, ...(company && { company }), message: values.message.trim() },
      { subject: `${copy.subject}: ${company ? `${name}, ${company}` : name}`, replyTo: email },
    );
    setState(ok ? "done" : "error");
  }

  return (
    <div className="rounded-panel border border-line bg-white p-6 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <FormSuccess
            key="done"
            title={copy.success.title}
            body={copy.success.body}
            className="min-h-[320px]"
          />
        ) : (
          <motion.form
            key="form"
            method="post"
            exit={{ opacity: 0, y: -12 }}
            onSubmit={onSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label={copy.fields.name}
                name="name"
                autoComplete="name"
                value={values.name}
                error={errors.name}
                onChange={(v) => set("name", v)}
              />
              <TextField
                label={copy.fields.email}
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                error={errors.email}
                onChange={(v) => set("email", v)}
              />
            </div>
            {copy.fields.company && (
              <TextField
                label={copy.fields.company}
                name="company"
                autoComplete="organization"
                value={values.company}
                error={errors.company}
                onChange={(v) => set("company", v)}
              />
            )}
            <TextAreaField
              label={copy.fields.message}
              name="message"
              rows={5}
              placeholder={copy.fields.messagePlaceholder}
              value={values.message}
              error={errors.message}
              onChange={(v) => set("message", v)}
            />

            {state === "error" && <FormError>{copy.error}</FormError>}

            <button
              type="submit"
              disabled={state === "sending"}
              className={cn(
                "inline-flex items-center justify-center gap-2 self-start rounded-button px-6 py-4 text-base font-semibold transition-colors max-sm:self-stretch",
                primaryButton,
              )}
            >
              {state === "sending" ? sending : copy.submit}
            </button>
            {copy.consent && <p className="text-caption text-brand-charcoal">{copy.consent}</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
