import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  budgetLabelMap,
  inquiryTypeLabelMap,
  timelineLabelMap,
  type ContactSubmissionInput,
} from "@/lib/contact-schema";

export type ContactSubmissionRecord = ContactSubmissionInput & {
  id: string;
  createdAt: string;
};

const contactStorePath = join(process.cwd(), "data", "contact-submissions.json");

async function ensureContactStore() {
  const directory = dirname(contactStorePath);
  await mkdir(directory, { recursive: true });

  try {
    await readFile(contactStorePath, "utf8");
  } catch {
    await writeFile(contactStorePath, "[]\n", "utf8");
  }
}

async function readContactStore() {
  await ensureContactStore();

  try {
    const file = await readFile(contactStorePath, "utf8");
    const parsed = JSON.parse(file) as ContactSubmissionRecord[];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeContactStore(entries: ContactSubmissionRecord[]) {
  await ensureContactStore();
  await writeFile(contactStorePath, `${JSON.stringify(entries, null, 2)}\n`, "utf8");
}

function formatRelativeDate(isoDate: string) {
  const createdAt = new Date(isoDate).getTime();
  const now = Date.now();
  const deltaHours = Math.max(1, Math.round((now - createdAt) / (1000 * 60 * 60)));

  if (deltaHours < 24) {
    return `${deltaHours} giờ trước`;
  }

  const deltaDays = Math.round(deltaHours / 24);
  return `${deltaDays} ngày trước`;
}

function maskEmail(email: string) {
  const [name, domain] = email.split("@");
  const visible = name.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(2, name.length - 2))}@${domain}`;
}

export async function createContactSubmission(input: ContactSubmissionInput) {
  const entries = await readContactStore();
  const record: ContactSubmissionRecord = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  entries.unshift(record);
  await writeContactStore(entries);

  return record;
}

export async function listRecentContactSubmissions(limit = 4) {
  const entries = await readContactStore();

  return entries.slice(0, limit).map((entry) => ({
    id: entry.id,
    name: entry.name,
    company: entry.company || "Cá nhân",
    email: maskEmail(entry.email),
    inquiryType: inquiryTypeLabelMap[entry.inquiryType],
    budget: budgetLabelMap[entry.budget],
    timeline: timelineLabelMap[entry.timeline],
    messagePreview: `${entry.message.slice(0, 120)}${entry.message.length > 120 ? "..." : ""}`,
    relativeCreatedAt: formatRelativeDate(entry.createdAt),
  }));
}

export async function getContactOverview() {
  const entries = await readContactStore();
  const companyCount = new Set(entries.map((entry) => entry.company).filter(Boolean)).size;
  const premiumLeadCount = entries.filter((entry) => entry.budget === "20m-40m" || entry.budget === "40m-plus").length;
  const urgentLeadCount = entries.filter((entry) => entry.timeline === "urgent").length;

  return {
    totalRequests: entries.length,
    companyCount,
    premiumLeadCount,
    urgentLeadCount,
  };
}