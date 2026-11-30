import React, { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

export type Language = "vi" | "en";

type Dictionary = Record<string, string>;

type Dictionaries = Record<Language, Dictionary>;

const dictionaries: Dictionaries = {
  vi: {
    nav_home: "Trang chủ",
    nav_project: "Dự án",
    nav_about: "Giới thiệu",
    nav_hobbie: "Sở thích",
    nav_contact: "Liên hệ",
    nav_skills: "Kỹ năng",
    nav_experience: "Học vấn",
    nav_label: "Điều hướng chính",

    header_theme_light: "Sáng",
    header_theme_dark: "Tối",
    header_theme_toggle: "Chuyển giao diện",
    header_menu_open: "Mở menu",
    header_menu_close: "Đóng menu",

    home_full_name: "Họ và tên",
    home_description: "Mô tả",
    home_age: "Tuổi",
    home_email: "Email",
    home_phone: "Số điện thoại",
    home_years_old: "tuổi",
    home_edit_profile: "Chỉnh sửa hồ sơ",
    home_save: "Lưu",
    home_cancel: "Hủy",

    home_profile_description: `Tôi là một Full-Stack Developer tỉ mỉ và tận tâm, có kinh nghiệm xây dựng các ứng dụng web responsive và có khả năng mở rộng.
Tôi chuyên về các công nghệ hiện đại như React, Next.js và Node.js, tập trung vào kiến trúc sạch và code dễ bảo trì.

Tôi luôn học hỏi liên tục và mang đến các giải pháp chất lượng cao nhằm nâng cao trải nghiệm người dùng và đáp ứng mục tiêu kinh doanh.`,

    about_title: "Giới thiệu",
    about_subtitle: "Hành trình, kỹ năng và kinh nghiệm của tôi",
    about_sectionTitle1: "Học vấn",
    about_sectionTitle2: "Kỹ năng lập trình",
    about_sectionTitle3: "Kỹ năng mềm",

    hobbies_title: "Phong cách sống & Sở thích",

    hobby_item_1_description: "Tôi thích những bản nhạc chill cảm xúc về đêm khi code hoặc thư giãn.",
    hobby_item_2_description: "Tôi chơi guitar acoustic và thu âm những bản cover instrumental nhẹ nhàng.",
    hobby_item_3_description: "Chơi bóng đá giúp tôi năng động hơn và rèn luyện kỹ năng làm việc nhóm.",
    hobby_item_4_description: "Tôi thích làm việc trong một không gian tối giản, mát mẻ và ánh sáng dịu để tập trung sâu.",

    contact_title: "Liên hệ với tôi",
    contact_placeholder_your: "Thông tin của bạn: {{field}}",
    contact_message_placeholder: "Nội dung...",
    contact_send_message: "Gửi tin nhắn",
    contact_sending: "Đang gửi...",
    contact_success: "🎉 Gửi tin nhắn thành công!",
    contact_error_required: "{{field}} là bắt buộc",
    contact_error_invalid_email: "Email không hợp lệ",
    contact_subject: "Chủ đề",
    contact_message: "Nội dung",
    project_description: "Dự án của tôi",
    project_title: "Dự án của tôi",
    project_view: "Xem dự án →",

    project_item_1_description: "Tạo bio link cá nhân bằng Next.js và TypeScript.",
    project_item_2_description: "Tạo website thương mại điện tử bằng React và Node.js.",
    project_item_3_description: "Tạo nền tảng mạng xã hội bằng React và Node.js.",
    project_item_4_description: "Game",

    home_eyebrow: "Xin chào, tôi là",
    home_role: "Full-Stack Developer",
    home_intro: "Tôi xây dựng các ứng dụng web responsive, có khả năng mở rộng bằng những công nghệ hiện đại. Tôi quan tâm đến kiến trúc rõ ràng, code dễ bảo trì và trải nghiệm người dùng chỉn chu.",
    home_view_projects: "Xem dự án",
    home_contact_me: "Liên hệ với tôi",
    home_copy_email: "Sao chép email",
    home_copy_url: "Sao chép liên kết hồ sơ",
    home_share: "Chia sẻ hồ sơ",
    home_show_qr: "Mã QR hồ sơ",
    home_copied: "Đã sao chép",
    home_shared: "Đã chia sẻ",
    home_copy_error: "Không thể sao chép. Vui lòng thử lại.",
    home_share_error: "Không thể chia sẻ hồ sơ này.",
    home_qr_error: "Không thể tạo mã QR. Vui lòng thử lại.",
    home_about_heading: "Về tôi",
    home_about_subheading: "Tập trung vào những điều thiết thực.",
    home_education: "Học vấn",
    home_major: "Ngành học",
    home_university: "Trường",
    home_major_name: "Công nghệ thông tin",
    home_university_name: "University of Information Technology",
    home_interests: "Lĩnh vực quan tâm",
    home_skills_heading: "Kỹ năng",
    home_skills_subheading: "Công nghệ tôi đã sử dụng trong dự án và hồ sơ hiện tại.",
    home_frontend: "Frontend",
    home_backend: "Backend",
    home_database: "Cơ sở dữ liệu",
    home_tools: "Công cụ & thư viện",
    home_projects_heading: "Dự án tiêu biểu",
    home_projects_subheading: "Một vài sản phẩm và thử nghiệm của tôi.",
    home_live_demo: "Xem trực tiếp",
    home_source_code: "Mã nguồn",
    home_experience_heading: "Học vấn & hành trình",
    home_experience_subheading: "Thông tin đã xác nhận từ hồ sơ hiện tại.",
    home_no_experience: "Thông tin kinh nghiệm làm việc hoặc thực tập chưa được bổ sung.",
    home_contact_heading: "Cùng kết nối",
    home_contact_subheading: "Bạn có dự án hoặc cơ hội phù hợp? Hãy gửi lời nhắn.",
    home_email_label: "Email",
    home_phone_label: "Điện thoại",
    home_name_label: "Tên của bạn",
    home_subject_label: "Chủ đề",
    home_message_label: "Tin nhắn",
    home_send_email: "Soạn email",
    home_mailto_notice: "Email sẽ được mở trong ứng dụng email của bạn. Tin nhắn chưa được gửi cho đến khi bạn tự xác nhận gửi.",
    home_required: "Vui lòng nhập {{field}}.",
    home_invalid_email: "Địa chỉ email chưa hợp lệ.",
    home_mailto_opening: "Đang mở ứng dụng email. Tin nhắn chưa được gửi.",
    home_back_top: "Lên đầu trang",
    home_footer_note: "Thiết kế tối giản, xây dựng bằng sự tỉ mỉ.",
    home_qr_title: "Quét để mở hồ sơ",
    home_profile_caption: "Hồ sơ cá nhân",
    home_tech_stack: "Công nghệ sử dụng",
    home_close: "Đóng",
    hobby_item_1_title: "Nhạc thư giãn",
    hobby_item_2_title: "Guitar",
    hobby_item_3_title: "Bóng đá",
    hobby_item_4_title: "Không gian làm việc",
    project_bio_description: "Trang hồ sơ cá nhân được xây dựng với Next.js và TypeScript.",
    project_shop_description: "Ứng dụng thương mại điện tử được xây dựng với React và Node.js.",
    project_social_description: "Nền tảng mạng xã hội được xây dựng với React và Node.js.",
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_project: "Projects",
    nav_hobbie: "Hobbies",
    nav_contact: "Contact",
    nav_skills: "Skills",
    nav_experience: "Experience",
    nav_label: "Primary navigation",

    header_theme_light: "Light",
    header_theme_dark: "Dark",
    header_theme_toggle: "Toggle theme",
    header_menu_open: "Open menu",
    header_menu_close: "Close menu",

    home_full_name: "Full Name",
    home_description: "Description",
    home_age: "Age",
    home_email: "Email",
    home_phone: "Phone",
    home_years_old: "years old",
    home_edit_profile: "Edit Profile",
    home_save: "Save",
    home_cancel: "Cancel",

    home_profile_description: `I am a dedicated and detail-oriented Full-Stack Developer with experience in building responsive and scalable web applications.
I specialize in modern technologies such as React, Next.js, and Node.js, with a strong focus on clean architecture and maintainable code.

I am committed to continuous learning and delivering high-quality solutions that enhance user experience and meet business objectives.`,

    about_title: "About Me",
    about_subtitle: "My journey, skills, and experiences",
    about_sectionTitle1: "Education",
    about_sectionTitle2: "Programming Skills",
    about_sectionTitle3: "Additional Skills",

    hobbies_title: "My Lifestyle & Hobbies",

    hobby_item_1_description: "I enjoy emotional late-night chill songs while coding or relaxing.",
    hobby_item_2_description: "I play acoustic guitar and record soft instrumental covers.",
    hobby_item_3_description: "Playing football helps me stay active and build teamwork skills.",
    hobby_item_4_description: "I love working in a cool, minimal, softly-lit environment for deep focus.",

    contact_title: "Contact Me",
    contact_placeholder_your: "Your {{field}}",
    contact_message_placeholder: "Your Message...",
    contact_send_message: "Send Message",
    contact_sending: "Sending...",
    contact_success: "🎉 Message sent successfully!",
    contact_error_required: "{{field}} is required",
    contact_error_invalid_email: "Invalid email format",
    contact_subject: "Subject",
    contact_message: "Message",
    project_description: "My Projects",
    project_title: "My Projects",
    project_view: "View project →",

    project_item_1_description: "Create a personal bio link using Next.js and TypeScript.",
    project_item_2_description: "Create an e-commerce shop using React and Node.js.",
    project_item_3_description: "Create a social media platform using React and Node.js.",
    project_item_4_description: "Game",

    home_eyebrow: "Hello, I'm",
    home_role: "Full-Stack Developer",
    home_intro: "I build responsive, scalable web applications with modern technologies. I care about clear architecture, maintainable code, and thoughtful user experiences.",
    home_view_projects: "View projects",
    home_contact_me: "Get in touch",
    home_copy_email: "Copy email",
    home_copy_url: "Copy profile link",
    home_share: "Share profile",
    home_show_qr: "Profile QR code",
    home_copied: "Copied",
    home_shared: "Shared",
    home_copy_error: "Could not copy. Please try again.",
    home_share_error: "Could not share this profile.",
    home_qr_error: "Could not create a QR code. Please try again.",
    home_about_heading: "About",
    home_about_subheading: "Focused on the things that matter.",
    home_education: "Education",
    home_major: "Field of study",
    home_university: "University",
    home_major_name: "Information Technology",
    home_university_name: "University of Information Technology",
    home_interests: "Areas of interest",
    home_skills_heading: "Skills",
    home_skills_subheading: "Technologies used in my existing projects and profile.",
    home_frontend: "Frontend",
    home_backend: "Backend",
    home_database: "Database",
    home_tools: "Tools & libraries",
    home_projects_heading: "Selected projects",
    home_projects_subheading: "A few things I've built and explored.",
    home_live_demo: "Live demo",
    home_source_code: "Source code",
    home_experience_heading: "Education & journey",
    home_experience_subheading: "Details confirmed by my current profile.",
    home_no_experience: "Work or internship experience has not been added yet.",
    home_contact_heading: "Let's connect",
    home_contact_subheading: "Have a project or opportunity in mind? Send me a note.",
    home_email_label: "Email",
    home_phone_label: "Phone",
    home_name_label: "Your name",
    home_subject_label: "Subject",
    home_message_label: "Message",
    home_send_email: "Compose email",
    home_mailto_notice: "Your email app will open. The message is not sent until you confirm it there.",
    home_required: "Please enter {{field}}.",
    home_invalid_email: "Please enter a valid email address.",
    home_mailto_opening: "Opening your email app. Your message has not been sent.",
    home_back_top: "Back to top",
    home_footer_note: "Minimal by design, built with care.",
    home_qr_title: "Scan to open this profile",
    home_profile_caption: "Personal profile",
    home_tech_stack: "Technology stack",
    home_close: "Close",
    hobby_item_1_title: "Chill music",
    hobby_item_2_title: "Guitar",
    hobby_item_3_title: "Football",
    hobby_item_4_title: "Workspace",
    project_bio_description: "A personal profile website built with Next.js and TypeScript.",
    project_shop_description: "An e-commerce application built with React and Node.js.",
    project_social_description: "A social platform built with React and Node.js.",
  },
};

interface I18nContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

const STORAGE_KEY = "my-bio.language";
const languageListeners = new Set<() => void>();

function subscribeToLanguage(listener: () => void) {
  languageListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    languageListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getStoredLanguage(): Language {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "vi" || saved === "en") return saved;
  return window.navigator.language?.toLowerCase().startsWith("vi") ? "vi" : "en";
}

function getServerLanguage(): Language {
  return "vi";
}

function format(template: string, params?: Record<string, string | number>) {
  if (!params) return template;
  return Object.keys(params).reduce((acc, k) => {
    return acc.replaceAll(`{{${k}}}`, String(params[k]));
  }, template);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getStoredLanguage,
    getServerLanguage
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    languageListeners.forEach((listener) => listener());
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => {
      const dict = dictionaries[language];
      const template = dict[key] ?? dictionaries.en[key] ?? key;
      return format(template, params);
    },
    [language]
  );

  const value = useMemo<I18nContextValue>(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
