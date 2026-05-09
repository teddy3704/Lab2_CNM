export type ProjectItem = {
  title: string;
  category: string;
  role: string;
  description: string;
  status: "Hoàn thành" | "Đang triển khai" | "Đang nghiên cứu";
  year: string;
  metrics: string;
  tech: string[];
  highlights: string[];
};

export const projects: ProjectItem[] = [
  {
    title: "Lab 2 CNM Portfolio Platform",
    category: "Academic / personal brand",
    role: "UI system, App Router, server actions, API design",
    description:
      "Website portfolio/blog cá nhân của Phan Van Tien, được nâng cấp từ bài lab thành một bộ demo full-stack có contact flow, API routes và visual direction rõ ràng.",
    status: "Hoàn thành",
    year: "2026",
    metrics: "Hoàn thiện flow từ branded UI -> server action -> JSON API",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Zod", "Route Handlers"],
    highlights: [
      "5+ routes cùng nested blog layout và dynamic route",
      "Contact form full-stack validate trên server",
      "Có public APIs để demo backend-for-frontend",
    ],
  },
  {
    title: "Student Progress Dashboard",
    category: "Internal dashboard prototype",
    role: "Data UX, metrics cards, responsive admin layout",
    description:
      "Prototype dashboard giúp theo dõi tiến độ học tập, deadline bài tập, KPI tự học và mục tiêu theo tuần bằng giao diện rõ ràng, ưu tiên tốc độ quét thông tin.",
    status: "Đang triển khai",
    year: "2026",
    metrics: "Tập trung trên data hierarchy và khả năng mở rộng thành admin mini",
    tech: ["React", "Socket.IO", "Node.js", "PostgreSQL"],
    highlights: [
      "Card metrics, section priorities và feed hoạt động",
      "Tính đến kịch bản mobile trước desktop",
      "Định hướng bổ sung authentication trong giai đoạn tiếp theo",
    ],
  },
  {
    title: "Course Notes Knowledge Base",
    category: "Content system",
    role: "Content modeling, search-ready information architecture",
    description:
      "Hệ thống ghi chú môn học và tài liệu lập trình được tổ chức thành topic, bài viết, snippet và checklist để dễ học lại và dễ chia sẻ cho bạn học cùng.",
    status: "Hoàn thành",
    year: "2025",
    metrics: "Ưu tiên typed content, slug rõ ràng và khả năng search về sau",
    tech: ["Next.js", "MDX", "TypeScript", "Figma"],
    highlights: [
      "Nội dung chia theo môn học, chủ đề và mức độ ưu tiên",
      "Slug dễ đọc, dễ nhớ và sẵn cho SEO",
      "Có thể nâng cấp thành blog học tập cá nhân bất cứ lúc nào",
    ],
  },
  {
    title: "Service Booking Prototype",
    category: "Product experiment",
    role: "UX flows, form logic, service presentation",
    description:
      "Prototype trang đặt lịch dịch vụ với mục tiêu trình bày thông tin ngắn gọn, bố cục dễ scan và giảm ma sát ở bước gửi yêu cầu ban đầu.",
    status: "Đang nghiên cứu",
    year: "2025",
    metrics: "Đang nghiên cứu thêm về validation, step form và frictionless conversion",
    tech: ["TypeScript", "Prisma", "NextAuth", "Tailwind CSS"],
    highlights: [
      "Chú ý đến empty state và thông điệp microcopy",
      "Triển khai theo hướng step-by-step để giảm effort nhập liệu",
      "Sẽ là nền tảng để học thêm về auth và dashboard đơn hàng",
    ],
  },
];