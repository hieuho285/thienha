import { ContactInfo, FooterLink, NavItem, PracticeArea } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Giới thiệu", href: "/about" },
  { label: "Liên Hệ", href: "/contact" },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    title: "Chiến lược Doanh nghiệp",
    description:
      "Cấu trúc pháp lý tinh vi cho các giao dịch sáp nhập, mua lại và tuân thủ quy định xuyên biên giới.",
    iconName: "globe",
  },
  {
    title: "Tranh tụng Quan trọng",
    description:
      "Đại diện mạnh mẽ và chiến lược tại các tòa án tiểu bang và liên bang cho các tranh chấp dân sự phức tạp.",
    iconName: "shield",
  },
  {
    title: "Sở hữu Trí tuệ",
    description:
      "Bảo vệ các sáng kiến và tài sản sáng tạo thông qua việc thực thi bằng sáng chế và nhãn hiệu mạnh mẽ.",
    iconName: "scale",
  },
];

export const CONTACT_INFO: ContactInfo[] = [
  {
    type: "phone",
    label: "Đường dây trực tiếp",
    value: "+1 (212) 555-9000",
    iconName: "phone",
  },
  {
    type: "address",
    label: "Văn phòng chính",
    value: "1200 Wall St, Tầng 42\nNew York, NY 10005",
    iconName: "mapPin",
  },
];

export const FOOTER_LINKS: FooterLink[] = [
  { label: "Tuyên bố miễn trừ", href: "#" },
  { label: "Chính sách bảo mật", href: "#" },
  { label: "Khả năng tiếp cận", href: "#" },
];

export const FIRM_INFO = {
  name: "Công Ty Luật Thiên Hà",
  shortName: "Thiên Hà",
  established: "2000",
  location: "Thành Phố Huế",
  phone: "0905-121-949",
  email: "luatthienha@gmail.com",
  address: "Số 5 Kiệt 56 Hai Bà Trưng, Thành Phố Huế",
  workingHours: "Thứ 2 - Thứ 6: 09:00 - 18:00 | Thứ 7: 09:00 - 13:00",
};

export const HERO_CONTENT = {
  badge: "Công ty Luật Thiên Hà",
  title: "Uy tín là nền tảng cho mọi hoạt động của chúng tôi.",
  description:
    "Với đội ngũ luật sư dày dạn kinh nghiệm và am hiểu sâu sắc thực tiễn, chúng tôi cam kết mang lại giải pháp pháp lý tối ưu, bảo vệ quyền lợi hợp pháp cho khách hàng.",
  primaryButton: "Đặt lịch tư vấn",
  secondaryButton: "Xem lịch sử công ty",
  backgroundImage:
    "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=2000",
};

export const PRACTICE_AREAS_SECTION = {
  title: "Lĩnh vực Chuyên môn",
  description:
    "Phương pháp đa ngành của chúng tôi đảm bảo mọi khách hàng nhận được tư vấn chuyên biệt phù hợp với tình hình pháp lý độc đáo của họ.",
  viewAllButton: "Xem tất cả lĩnh vực",
};

export const CONTACT_SECTION = {
  title: "Liên hệ với Đối tác của chúng tôi",
  description:
    "Bảo mật và liêm chính là nền tảng của công ty chúng tôi. Hãy liên hệ ngay hôm nay để được đánh giá ban đầu miễn phí về vấn đề pháp lý của bạn.",
  formLabels: {
    fullName: "Họ và tên",
    email: "Địa chỉ email",
    practiceInterest: "Lĩnh vực quan tâm",
    caseSummary: "Tóm tắt vụ việc",
  },
  formPlaceholders: {
    fullName: "Nguyễn Văn A",
    email: "nguyen@example.com",
    caseSummary: "Luật sư của chúng tôi có thể hỗ trợ bạn như thế nào?",
  },
  practiceOptions: [
    "Luật Doanh nghiệp",
    "Tranh tụng Dân sự",
    "Sở hữu Trí tuệ",
    "Khác",
  ],
  submitButton: "Yêu cầu tư vấn chuyên nghiệp",
};
