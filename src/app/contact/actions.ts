"use server";

import { revalidatePath } from "next/cache";
import { initialContactActionState, type ContactActionState } from "@/app/contact/contact-action-state";
import { contactSubmissionSchema } from "@/lib/contact-schema";
import { createContactSubmission } from "@/lib/contact-store";

function getRawContactValues(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    inquiryType: String(formData.get("inquiryType") ?? ""),
    budget: String(formData.get("budget") ?? ""),
    timeline: String(formData.get("timeline") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
}

export async function submitContactAction(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const rawValues = getRawContactValues(formData);
  const validated = contactSubmissionSchema.safeParse(rawValues);

  if (!validated.success) {
    return {
      success: false,
      message: "Kiểm tra lại một vài trường và gửi lại giúp tôi.",
      fieldErrors: validated.error.flatten().fieldErrors,
      values: rawValues,
    };
  }

  const created = await createContactSubmission(validated.data);
  revalidatePath("/contact");

  return {
    success: true,
    message: "Đã gửi yêu cầu thành công. Tôi sẽ phản hồi trong vòng 24 giờ.",
    fieldErrors: {},
    values: { ...initialContactActionState.values },
    createdId: created.id,
  };
}