import { contactSubmissionSchema } from "@/lib/contact-schema";
import { createContactSubmission, getContactOverview, listRecentContactSubmissions } from "@/lib/contact-store";

export const runtime = "nodejs";

export async function GET() {
  const [overview, recentRequests] = await Promise.all([
    getContactOverview(),
    listRecentContactSubmissions(6),
  ]);

  return Response.json({ overview, recentRequests });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const validated = contactSubmissionSchema.safeParse(payload);

  if (!validated.success) {
    return Response.json(
      {
        message: "Payload contact không hợp lệ.",
        errors: validated.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const created = await createContactSubmission(validated.data);

  return Response.json(
    {
      message: "Đã tạo yêu cầu thành công.",
      submission: {
        id: created.id,
        createdAt: created.createdAt,
      },
    },
    { status: 201 },
  );
}