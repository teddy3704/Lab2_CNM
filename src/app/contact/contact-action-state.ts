import type { ContactFieldName } from "@/lib/contact-schema";

export type ContactActionState = {
  success: boolean;
  message: string;
  fieldErrors: Partial<Record<ContactFieldName, string[]>>;
  values: Record<string, string>;
  createdId?: string;
};

export const initialContactActionState: ContactActionState = {
  success: false,
  message: "",
  fieldErrors: {},
  values: {
    name: "",
    email: "",
    company: "",
    inquiryType: "portfolio-redesign",
    budget: "10m-20m",
    timeline: "2-4-weeks",
    message: "",
  },
};