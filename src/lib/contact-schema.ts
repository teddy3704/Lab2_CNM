import { z } from "zod";

export const inquiryTypeOptions = [
  { value: "portfolio-redesign", label: "Portfolio redesign" },
  { value: "landing-page", label: "Landing page / marketing site" },
  { value: "content-platform", label: "Blog / content platform" },
  { value: "dashboard", label: "Internal dashboard" },
  { value: "other", label: "Tư vấn khác" },
] as const;

export const budgetOptions = [
  { value: "under-10m", label: "Dưới 10 triệu" },
  { value: "10m-20m", label: "10 - 20 triệu" },
  { value: "20m-40m", label: "20 - 40 triệu" },
  { value: "40m-plus", label: "Trên 40 triệu" },
] as const;

export const timelineOptions = [
  { value: "urgent", label: "Cần khởi động ngay" },
  { value: "2-4-weeks", label: "Trong 2 - 4 tuần" },
  { value: "1-2-months", label: "Trong 1 - 2 tháng" },
  { value: "flexible", label: "Linh hoạt" },
] as const;

const emptyStringToUndefined = <TSchema extends z.ZodTypeAny>(schema: TSchema) =>
  z.preprocess((value) => {
    if (typeof value !== "string") {
      return value;
    }

    const trimmed = value.trim();
    return trimmed === "" ? undefined : trimmed;
  }, schema.optional());

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Nhập tên ít nhất 2 ký tự.").max(60, "Tên quá dài."),
  email: z.string().trim().email("Nhập đúng định dạng email.").max(120, "Email quá dài."),
  company: emptyStringToUndefined(z.string().max(80, "Tên công ty quá dài.")),
  inquiryType: z.enum(inquiryTypeOptions.map((item) => item.value) as [string, ...string[]], {
    message: "Chọn một loại dự án phù hợp.",
  }),
  budget: z.enum(budgetOptions.map((item) => item.value) as [string, ...string[]], {
    message: "Chọn ngân sách dự kiến.",
  }),
  timeline: z.enum(timelineOptions.map((item) => item.value) as [string, ...string[]], {
    message: "Chọn mốc thời gian mong muốn.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Mô tả ngắn quá, hãy viết rõ hơn để tôi hiểu bài toán.")
    .max(1200, "Nội dung đang quá giới hạn 1200 ký tự."),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export type ContactFieldName = keyof ContactSubmissionInput;

export const inquiryTypeLabelMap = Object.fromEntries(
  inquiryTypeOptions.map((item) => [item.value, item.label]),
) as Record<ContactSubmissionInput["inquiryType"], string>;

export const budgetLabelMap = Object.fromEntries(
  budgetOptions.map((item) => [item.value, item.label]),
) as Record<ContactSubmissionInput["budget"], string>;

export const timelineLabelMap = Object.fromEntries(
  timelineOptions.map((item) => [item.value, item.label]),
) as Record<ContactSubmissionInput["timeline"], string>;