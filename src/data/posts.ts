export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  coverNote: string;
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "app-router-cho-portfolio-sinh-vien",
    title: "App Router cho portfolio sinh viên: cách tôi biến bài lab thành một hệ thống có tổ chức",
    excerpt:
      "Từ root layout đến nested blog layout, đây là cách tôi đặt nền cấu trúc cho portfolio cá nhân để nó không giống một bài demo một trang.",
    category: "App Router",
    readTime: "7 phút đọc",
    publishedAt: "06/05/2026",
    coverNote: "Nếu layout được tổ chức tốt ngay từ đầu, việc mở rộng bài lab thành portfolio sẽ dễ dàng hơn rất nhiều.",
    content: [
      "Khi bắt tay vào bài lab này, tôi không muốn dừng lại ở một trang chủ và vài route minh hoạ. Tôi muốn App Router trở thành xương sống cho toàn bộ portfolio, nơi mỗi trang có vai trò riêng nhưng vẫn thuộc về cùng một hệ thống thị giác và điều hướng.",
      "Vì vậy, tôi tách root layout để chứa navbar, footer, background và metadata chung. Sau đó, tôi dùng nested layout cho blog để tạo ra một lớp ngữ cảnh riêng: có sidebar, có danh mục, có tính chất editorial. Cách làm này giúp project có chiều sâu hơn và mở rộng rất tự nhiên.",
      "Bài học lớn nhất mà tôi rút ra là: route structure chính là một phần của design. Nếu route và layout được nghĩ kỹ, component trở nên sạch hơn, nội dung dễ sắp xếp hơn, và mỗi thay đổi về sau đều có điểm tựa rõ ràng.",
    ],
  },
  {
    slug: "server-action-khong-chi-la-submit-form",
    title: "Server Action không chỉ là submit form: đây là cách tôi làm contact page giống một sản phẩm thật",
    excerpt:
      "Tôi muốn trang liên hệ của mình có giá trị backend thật, nên đã kết hợp form client, validation phía server và route handler JSON trong cùng một flow.",
    category: "Full-stack",
    readTime: "6 phút đọc",
    publishedAt: "03/05/2026",
    coverNote: "Một contact page tốt không dừng lại ở nút mailto. Nó cần cho thấy bạn hiểu cách dữ liệu đi qua hệ thống.",
    content: [
      "Tôi muốn contact page của mình có cảm giác chuyên nghiệp hơn một danh sách link liên hệ. Vì vậy, tôi đưa form lên một client component để xử lý trạng thái submit, nhưng validation và mutation thì chạy trên server action. Cách phân tách này giữ được cả trải nghiệm và tính kỷ luật của hệ thống.",
      "Zod giúp tôi quy định rõ từng field: tên, email, budget, timeline và message. Nếu người dùng nhập sai, thông điệp lỗi hiện ngay trong flow. Nếu hợp lệ, dữ liệu được ghi vào store nội bộ và phần recent requests trên trang contact cập nhật lại.",
      "Ngoài server action, tôi còn mở thêm route handler `/api/contact` để app có thể trình bày được hướng backend-for-frontend. Đây là cách tôi biến một bài lab giao diện thành một bộ demo có layer dữ liệu thực sự.",
    ],
  },
  {
    slug: "loading-error-404-cho-web-ca-nhan",
    title: "Loading, error và 404 cho web cá nhân: những điểm nhỏ nhưng tạo cảm giác production",
    excerpt:
      "Nếu muốn portfolio của mình trông nghiêm túc hơn, tôi không thể bỏ qua loading skeleton, error boundary và các trang 404 có bối cảnh rõ ràng.",
    category: "UX",
    readTime: "7 phút đọc",
    publishedAt: "30/04/2026",
    coverNote: "Một website đẹp không chỉ ở lúc mọi thứ suôn sẻ, mà còn ở cách nó ứng xử khi mọi thứ không theo kế hoạch.",
    content: [
      "Skeleton loading giúp portfolio của tôi trông nhanh hơn trong mắt người xem. Thay vì để màn hình trống, tôi chủ động đặt các khối placeholder để giữ nhịp đọc và duy trì sự tự tin của giao diện.",
      "Error boundary cho blog là một chi tiết tôi rất thích. Nó cho phép lỗi được khoanh lại trong đúng segment, không làm vỡ toàn bộ layout. Điều này giống cách một sản phẩm thật sẽ được thiết kế: lỗi ở đâu, xử lý ở đó.",
      "Với 404, tôi tách local not-found cho blog và global 404 cho toàn ứng dụng. Nhờ vậy, thông điệp không bị chung chung. Người dùng biết rõ mình đang lạc ở bài viết hay lạc ở toàn bộ website.",
    ],
  },
  {
    slug: "typed-content-giup-project-sach-hon",
    title: "Typed content giúp project sạch hơn: bài học từ việc đồng nhất dữ liệu projects, posts và profile",
    excerpt:
      "Khi dữ liệu được model hoá tốt bằng TypeScript, component trở nên dễ đọc, dễ sửa và dễ mở rộng hơn rất nhiều.",
    category: "Architecture",
    readTime: "5 phút đọc",
    publishedAt: "27/04/2026",
    coverNote: "Càng về sau, một project có typed data càng ít bị rơi vào tình trạng sửa một chỗ, vỡ ba chỗ.",
    content: [
      "Trong version nâng cấp của portfolio này, tôi không để tên, MSSV, GitHub hay giới thiệu nằm lung tung ở nhiều file. Tôi đưa về một profile source chung, từ đó navbar, footer, metadata, about và contact đều dùng cùng dữ liệu.",
      "Cách làm tương tự được áp dụng cho projects và posts. Mỗi object có trường rõ ràng, component render theo schema thay vì suy đoán. Nhờ vậy, lúc tôi thêm trang hồ sơ và cá nhân hoá nội dung, project vẫn giữ được sự ổn định.",
      "Tôi nhận ra rằng một portfolio đẹp không chỉ cần CSS tốt. Nó cần một tầng dữ liệu trong trẻo. Typed content chính là một phần của chất lượng đó.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}