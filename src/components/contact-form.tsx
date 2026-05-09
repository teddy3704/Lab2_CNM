"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  budgetOptions,
  inquiryTypeOptions,
  timelineOptions,
  type ContactFieldName,
} from "@/lib/contact-schema";
import {
  submitContactAction,
} from "@/app/contact/actions";
import { initialContactActionState, type ContactActionState } from "@/app/contact/contact-action-state";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
    >
      {pending ? "Đang gửi yêu cầu..." : "Gửi yêu cầu hợp tác"}
    </button>
  );
}

function FieldError({ state, field }: { state: ContactActionState; field: ContactFieldName }) {
  const error = state.fieldErrors[field]?.[0];

  if (!error) {
    return null;
  }

  return <p className="mt-2 text-sm text-secondary-dark">{error}</p>;
}

const inputClassName =
  "mt-2 w-full appearance-none rounded-3xl border border-foreground/10 bg-white/86 px-4 py-3 text-sm text-foreground shadow-[0_10px_24px_rgba(24,35,15,0.04)] outline-none transition duration-300 focus:border-primary focus:shadow-[0_0_0_4px_rgba(31,95,81,0.08)]";

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactAction, initialContactActionState);
  const normalizedState =
    state && typeof state === "object"
      ? {
          success: "success" in state ? Boolean(state.success) : false,
          message: "message" in state && typeof state.message === "string" ? state.message : "",
          fieldErrors:
            "fieldErrors" in state && state.fieldErrors && typeof state.fieldErrors === "object"
              ? state.fieldErrors
              : {},
          values:
            "values" in state && state.values && typeof state.values === "object"
              ? { ...initialContactActionState.values, ...state.values }
              : initialContactActionState.values,
          createdId:
            "createdId" in state && typeof state.createdId === "string" ? state.createdId : undefined,
        }
      : initialContactActionState;

  const formKey = normalizedState.createdId ?? "contact-form";

  return (
    <div className="glass-card overflow-hidden">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="section-kicker">Server action</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Mở brief dự án</h2>
        </div>
        <span className="chip">Validated with Zod</span>
      </div>

      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Form này gửi trực tiếp vào server action, validate phía server và lưu vào data store nội bộ để mô phỏng một full-stack flow hoàn chỉnh trong Next.js.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl border border-foreground/10 bg-white/72 p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Brief cần có</p>
          <p className="mt-3 text-sm leading-7 text-foreground">Mục tiêu rõ ràng</p>
        </div>
        <div className="rounded-3xl border border-foreground/10 bg-white/72 p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Ngữ cảnh</p>
          <p className="mt-3 text-sm leading-7 text-foreground">Người dùng và use case</p>
        </div>
        <div className="rounded-3xl border border-foreground/10 bg-white/72 p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-muted">Mốc thời gian</p>
          <p className="mt-3 text-sm leading-7 text-foreground">Deadline và ưu tiên</p>
        </div>
      </div>

      <form key={formKey} action={formAction} className="mt-8 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-foreground">Họ và tên</span>
            <input
              name="name"
              defaultValue={normalizedState.values.name}
              placeholder="Nguyễn Văn A"
              className={inputClassName}
            />
            <FieldError state={normalizedState} field="name" />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-foreground">Email</span>
            <input
              name="email"
              type="email"
              defaultValue={normalizedState.values.email}
              placeholder="ban@company.com"
              className={inputClassName}
            />
            <FieldError state={normalizedState} field="email" />
          </label>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-foreground">Công ty / Studio</span>
            <input
              name="company"
              defaultValue={normalizedState.values.company}
              placeholder="Tên đơn vị của bạn"
              className={inputClassName}
            />
            <FieldError state={normalizedState} field="company" />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-foreground">Loại dự án</span>
            <select
              name="inquiryType"
              defaultValue={normalizedState.values.inquiryType}
              className={inputClassName}
            >
              {inquiryTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <FieldError state={normalizedState} field="inquiryType" />
          </label>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-foreground">Ngân sách dự kiến</span>
            <select
              name="budget"
              defaultValue={normalizedState.values.budget}
              className={inputClassName}
            >
              {budgetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <FieldError state={normalizedState} field="budget" />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-foreground">Timeline</span>
            <select
              name="timeline"
              defaultValue={normalizedState.values.timeline}
              className={inputClassName}
            >
              {timelineOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <FieldError state={normalizedState} field="timeline" />
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-semibold text-foreground">Mô tả ngắn về bài toán</span>
          <textarea
            name="message"
            defaultValue={normalizedState.values.message}
            rows={6}
            placeholder="Bạn đang cần một website hay một dashboard? Mục tiêu kinh doanh là gì, deadline ra sao, và bạn muốn người dùng cảm nhận điều gì khi vào sản phẩm?"
            className={`${inputClassName} min-h-36 resize-y`}
          />
          <FieldError state={normalizedState} field="message" />
        </label>

        <div className="flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-white/70 p-4 md:flex-row md:items-center md:justify-between">
          <p className={`text-sm leading-7 ${normalizedState.success ? "text-primary" : "text-muted"}`}>
            {normalizedState.message || "Tôi ưu tiên brief rõ mục tiêu, đối tượng người dùng và deadline."}
          </p>
          <SubmitButton />
        </div>
      </form>
    </div>
  );
}