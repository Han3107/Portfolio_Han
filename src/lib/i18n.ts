export type Locale = "en" | "vi";

export const translations = {
  en: {
    language: {
      label: "Language",
      english: "EN",
      vietnamese: "VI",
    },
    nav: {
      Home: "Home",
      About: "About",
      Services: "Services",
      Blog: "Blog",
      Project: "Project",
      Certifications: "Certifications",
      Contact: "Contact",
    },
    common: {
      viewResume: "View Resume",
      viewAllProjects: "View All Projects",
      openRepo: "Open repository",
      openLive: "Open live site",
      pages: "Pages",
      builtWith: "Built with Next.js & TailwindCSS",
      madeIn: "Vietnam",
    },
    hero: {
      role: "Tester Intern",
      intro:
        "Information Technology student with a strong learning mindset and basic knowledge of software testing. Seeking a Tester Internship to apply academic knowledge in real-world projects.",
      note: "Testing with care & attention to detail",
      hire: "Hire Portfolio",
      explore: "Explore Work",
      leftWord: "TESTER",
      rightWord: "INTERN",
      portraitAlt: "Han Han portrait",
    },
    aboutPreview: {
      label: "About Me",
      title:
        "Ensuring software quality through meticulous testing and keen observation",
      description:
        "Focused on software quality assurance, learning modern testing tools, and finding bugs before users do.",
      cta: "More About Me",
    },
    aboutCards: [
      {
        tag: "Pixel-Perfect",
        title: "Visual Memory & Observation",
        description:
          "Strong visual memory and keen attention to detail. I can quickly spot UI inconsistencies and debug complex code patterns at a glance.",
      },
      {
        tag: "Fast Reflexes",
        title: "Agile Problem Solving",
        description:
          "Quick thinking and rapid adaptation to new challenges. Able to troubleshoot bugs efficiently and handle high-pressure situations.",
      },
      {
        tag: "High Proficiency",
        title: "Microsoft Word Mastery",
        description:
          "Expert-level skills in Microsoft Word. Highly proficient in fast typing, advanced text formatting, and efficient information processing.",
      },
      {
        tag: "Robust Systems",
        title: "End-to-End Testing",
        description:
          "Combining my observation skills with testing methodologies to ensure software quality, reliability, and seamless user experiences.",
      },
    ],
    experience: {
      label: "Work Experience",
      title: "Current Role & Practical Experience",
      description:
        "Hands-on QA and Software Testing experience on production web and mobile products.",
      statusActive: "Currently Working",
      items: [
        {
          period: "06/2026 - Present",
          role: "QA / Software Tester",
          company: "TK Standard Technology Co., Ltd (TK Engineering)",
          location: "Da Nang, Vietnam",
          summary:
            "Working on enterprise digital transformation and product engineering projects, ensuring software quality across web dashboards, mobile apps, and e-commerce storefronts.",
          responsibilities: [
            "Design manual test cases (Functional, UI/UX, Localization, Edge Cases) from SRS and Figma specs.",
            "Execute testing, log bugs, and verify fixes via ClickUp across web and mobile releases.",
            "Perform regression testing and collaborate closely with developers to ensure release quality.",
          ],
          projectsLabel: "Key Products Tested",
          products: [
            {
              name: "InsideSync (Web & Mobile App)",
              href: "https://dashboard-dev.insidesync.ai",
              scope:
                "Tested Calendar, AI Logics, Health, Health Circle, Onboarding, Profile, Offline state, and new UI layouts.",
            },
            {
              name: "Golf E-Commerce Storefront",
              href: "https://golf-ecommerce.pages.dev/shop",
              scope:
                "Tested UI/UX, shopping/checkout flows, and data synchronization between Contentful CMS, Shopify, and the storefront.",
            },
            {
              name: "BDX - Business Digital Transformation Portal",
              href: "https://bdx.tkstandardtech.com/",
              scope:
                "Tested UI/UX and core flows across Assessment tools, Solutions & Platforms, News & Stories, Search, Auth (Login/Register), and Localization.",
            },
          ],
          tools: [
            "Manual Testing",
            "ClickUp",
            "Figma",
            "SRS Analysis",
            "Regression Testing",
            "Mobile & Web QA",
          ],
        },
      ],
    },
    techStack: {
      label: "My Tech Stack",
      title: "Tools & Technologies I Work With",
      description:
        "A comprehensive list of technologies I use to bring ideas to life.",
    },
    featured: {
      label: "Featured Work",
      title: "Latest Projects That Recently Done",
      description:
        "Explore my recent projects showcasing software testing skills.",
    },
    github: {
      title: "GitHub Stats",
      chartTitle: "Monthly Contribution Activity",
      chartPeriod: "451 contributions · 2026",
      contributionsLabel: "Contributions (Last Year)",
      projectsLabel: "Projects",
      coreStackLabel: "Core Stack",
      coreStackValue: "Manual Testing · Postman · Next.js · NestJS",
      languagesTitle: "Most Used Languages",
      viewProfile: "View Full Profile on GitHub",
      scrollDetails: "Scroll to details",
      levels: {
        peak: "Peak",
        high: "High",
        moderate: "Moderate",
        low: "Low",
      },
    },
    certifications: {
      label: "Achievements",
      title: "Certifications",
      titlePrefix: "Professional",
      description:
        "A collection of certificates and achievements from my learning journey.",
      previewDescription:
        "Recognized certifications demonstrating expertise and commitment to professional development.",
      viewAll: "View All",
      issued: "Issued:",
      validUntil: "Valid Until:",
    },
    memories: {
      label: "Gallery",
      titleA: "Moments &",
      titleB: "memories.",
      description:
        "A curated collection of memorable moments, gathered into a personal gallery within this portfolio.",
      balanced: "Balanced",
      wide: "Wide",
      compact: "Compact",
      shuffle: "Shuffle",
      imageAlt: "Memory",
      close: "Close gallery image",
      previous: "Previous image",
      next: "Next image",
    },
    blog: {
      label: "Blog",
      titleA: "Thoughts &",
      titleB: "Insights",
      description:
        "Writing about software testing, QA methodologies, and everything in between.",
    },
    contactCta: {
      label: "Get In Touch",
      title: "Let's Work Together",
      description:
        "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!",
      button: "Send a Message",
    },
    footer: {
      titleA: "Get",
      titleAccent: "Ready To",
      titleB: "Work",
      titleMuted: "Together",
      emailLabel: "Email Address",
      services: "Services",
      contact: "Contact",
      copyright: "(c) 2026 Han Han. Made with",
      inVietnam: "in Vietnam",
    },
    aboutPage: {
      label: "About Me",
      titleA: "Passionate Tester,",
      titleB: "Quality Advocate",
      description:
        "I'm Han Han, a 3rd-year IT student with a passion for software testing and quality assurance. I believe in thorough testing, attention to detail, and continuous learning.",
      skillsLabel: "What I Do",
      skillsTitle: "Skills & Expertise",
      journeyLabel: "My Journey",
      journeyTitle: "Education & Experience",
    },
    skills: [
      { name: "Programming", desc: "Java, Dart, JavaScript" },
      { name: "Backend", desc: "Spring Boot, RESTful API" },
      { name: "Database", desc: "MySQL" },
      { name: "Frontend", desc: "ReactJS, HTML, CSS" },
      { name: "Mobile", desc: "Flutter (BLoC State Management)" },
      { name: "Tools", desc: "Git (GitHub, GitLab), Postman" },
    ],
    timeline: [
      {
        year: "2024 - Present",
        title: "3rd Year - IT Student",
        place: "University of Technology",
        desc: "Focusing on software testing, QA methodologies, and automation testing.",
      },
      {
        year: "2023 - 2024",
        title: "2nd Year - IT Student",
        place: "University of Technology",
        desc: "Built academic projects and learned manual testing, API testing techniques.",
      },
      {
        year: "2022 - 2023",
        title: "1st Year - IT Student",
        place: "University of Technology",
        desc: "Started programming journey with C/C++, Java, and web fundamentals.",
      },
    ],
    projectsPage: {
      label: "Projects",
      titleA: "My",
      titleB: "Creative Work",
      description:
        "A collection of projects that showcase my skills in software testing, from manual testing to automation solutions.",
    },
    servicesPage: {
      label: "Services",
      titleA: "What I",
      titleB: "Can Do",
      description:
        "From test planning to bug reporting, I offer comprehensive software testing services to ensure your product quality.",
    },
    contactPage: {
      label: "Contact",
      titleA: "Let's",
      titleB: "Connect",
      description:
        "Have a project in mind or just want to say hello? I'd love to hear from you.",
      getInTouch: "Get in Touch",
      info:
        "Feel free to reach out through any of the channels below. I typically respond within 24 hours.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      follow: "Follow Me",
      fullName: "Full Name",
      emailAddress: "Email Address",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "John Doe",
      emailPlaceholder: "john@example.com",
      subjectPlaceholder: "Project Inquiry",
      messagePlaceholder: "Tell me about your project...",
      submit: "Send Message",
      success: "Thank you for your message! I will get back to you soon.",
    },
  },
  vi: {
    language: {
      label: "Ngôn ngữ",
      english: "EN",
      vietnamese: "VI",
    },
    nav: {
      Home: "Trang chủ",
      About: "Giới thiệu",
      Services: "Dịch vụ",
      Blog: "Blog",
      Project: "Dự án",
      Certifications: "Chứng chỉ",
      Contact: "Liên hệ",
    },
    common: {
      viewResume: "Xem CV",
      viewAllProjects: "Xem tất cả dự án",
      openRepo: "Mở mã nguồn",
      openLive: "Mở trang demo",
      pages: "Trang",
      builtWith: "Xây dựng bằng Next.js & TailwindCSS",
      madeIn: "Việt Nam",
    },
    hero: {
      role: "Thực tập sinh Tester",
      intro:
        "Sinh viên Công nghệ Thông tin có tinh thần học hỏi tốt và kiến thức nền tảng về kiểm thử phần mềm. Mong muốn ứng tuyển vị trí Tester Intern để áp dụng kiến thức vào dự án thực tế.",
      note: "Kiểm thử cẩn thận và chú ý chi tiết",
      hire: "Liên hệ hợp tác",
      explore: "Xem dự án",
      leftWord: "TESTER",
      rightWord: "INTERN",
      portraitAlt: "Ảnh chân dung Han Han",
    },
    aboutPreview: {
      label: "Về mình",
      title:
        "Đảm bảo chất lượng phần mềm bằng kiểm thử cẩn thận và khả năng quan sát tốt",
      description:
        "Tập trung vào đảm bảo chất lượng phần mềm, học các công cụ kiểm thử hiện đại và phát hiện lỗi trước khi người dùng gặp phải.",
      cta: "Xem thêm về mình",
    },
    aboutCards: [
      {
        tag: "Chuẩn từng chi tiết",
        title: "Ghi nhớ hình ảnh & quan sát",
        description:
          "Có khả năng ghi nhớ hình ảnh và chú ý đến chi tiết, giúp nhận ra lỗi giao diện và vấn đề trong luồng sử dụng nhanh hơn.",
      },
      {
        tag: "Phản xạ nhanh",
        title: "Giải quyết vấn đề linh hoạt",
        description:
          "Tư duy nhanh, dễ thích nghi với thử thách mới và có thể xử lý lỗi hiệu quả trong môi trường áp lực.",
      },
      {
        tag: "Thành thạo",
        title: "Kỹ năng Microsoft Word",
        description:
          "Sử dụng Microsoft Word tốt, thao tác văn bản nhanh, định dạng tài liệu gọn gàng và xử lý thông tin hiệu quả.",
      },
      {
        tag: "Quy trình chắc chắn",
        title: "Kiểm thử đầu cuối",
        description:
          "Kết hợp khả năng quan sát với phương pháp kiểm thử để nâng cao độ ổn định, độ tin cậy và trải nghiệm người dùng.",
      },
    ],
    experience: {
      label: "Kinh nghiệm làm việc",
      title: "Công việc hiện tại & kinh nghiệm thực tế",
      description:
        "Kinh nghiệm kiểm thử phần mềm thực tế trên các sản phẩm web, mobile app và thương mại điện tử.",
      statusActive: "Đang làm việc",
      items: [
        {
          period: "06/2026 - Hiện tại",
          role: "QA / Software Tester",
          company: "TK Standard Technology Co., Ltd (TK Engineering)",
          location: "Đà Nẵng, Việt Nam",
          summary:
            "Tham gia kiểm thử các sản phẩm chuyển đổi số doanh nghiệp, đảm bảo chất lượng trên web dashboard, ứng dụng di động và hệ thống thương mại điện tử.",
          responsibilities: [
            "Thiết kế test case thủ công (Functional, UI/UX, Localization, Edge Cases) từ tài liệu SRS và thiết kế Figma.",
            "Thực thi kiểm thử, báo lỗi và xác minh bản sửa lỗi qua ClickUp trên các bản phát hành web và mobile.",
            "Thực hiện regression testing và phối hợp trực tiếp với lập trình viên để đảm bảo chất lượng release.",
          ],
          projectsLabel: "Sản phẩm đã kiểm thử",
          products: [
            {
              name: "InsideSync (Web & Mobile App)",
              href: "https://dashboard-dev.insidesync.ai",
              scope:
                "Kiểm thử các module Calendar, AI Logics, Health, Health Circle, Onboarding, Profile, trạng thái Offline và giao diện mới.",
            },
            {
              name: "Golf E-Commerce Storefront",
              href: "https://golf-ecommerce.pages.dev/shop",
              scope:
                "Kiểm thử UI/UX, luồng mua hàng/thanh toán và đồng bộ dữ liệu giữa Contentful CMS, Shopify và storefront.",
            },
            {
              name: "BDX - Cổng Hỗ trợ Chuyển đổi số Doanh nghiệp",
              href: "https://bdx.tkstandardtech.com/",
              scope:
                "Kiểm thử UI/UX và các luồng chính gồm Công cụ đánh giá chuyển đổi số, Giải pháp & Nền tảng, Tin tức & Câu chuyện, Tìm kiếm, Đăng nhập/Đăng ký và đa ngôn ngữ.",
            },
          ],
          tools: [
            "Manual Testing",
            "ClickUp",
            "Figma",
            "Phân tích SRS",
            "Regression Testing",
            "Web & Mobile QA",
          ],
        },
      ],
    },
    techStack: {
      label: "Công nghệ của mình",
      title: "Công cụ & công nghệ mình sử dụng",
      description:
        "Danh sách các công nghệ mình dùng để biến ý tưởng thành sản phẩm.",
    },
    featured: {
      label: "Dự án nổi bật",
      title: "Các dự án gần đây",
      description:
        "Khám phá những dự án gần đây thể hiện kỹ năng phát triển và kiểm thử phần mềm của mình.",
    },
    github: {
      title: "Thống kê GitHub",
      chartTitle: "Hoạt động đóng góp theo tháng",
      chartPeriod: "451 đóng góp · 2026",
      contributionsLabel: "Đóng góp (12 tháng qua)",
      projectsLabel: "Dự án",
      coreStackLabel: "Trọng tâm chuyên môn",
      coreStackValue: "Manual Testing · Postman · Next.js · NestJS",
      languagesTitle: "Ngôn ngữ sử dụng nhiều nhất",
      viewProfile: "Xem hồ sơ GitHub đầy đủ",
      scrollDetails: "Cuộn xuống chi tiết",
      levels: {
        peak: "Cao nhất",
        high: "Cao",
        moderate: "Trung bình",
        low: "Thấp",
      },
    },
    certifications: {
      label: "Thành tích",
      title: "Chứng chỉ",
      titlePrefix: "Các",
      description:
        "Một số chứng chỉ và thành tích trong quá trình học tập của mình.",
      previewDescription:
        "Các chứng chỉ thể hiện quá trình học tập, chuyên môn và tinh thần phát triển bản thân.",
      viewAll: "Xem tất cả",
      issued: "Ngày cấp:",
      validUntil: "Có hiệu lực đến:",
    },
    memories: {
      label: "Thư viện ảnh",
      titleA: "Khoảnh khắc &",
      titleB: "kỷ niệm.",
      description:
        "Bộ sưu tập những khoảnh khắc đáng nhớ, được lưu lại trong thư viện cá nhân của portfolio này.",
      balanced: "Cân bằng",
      wide: "Ảnh rộng",
      compact: "Gọn",
      shuffle: "Xáo ảnh",
      imageAlt: "Kỷ niệm",
      close: "Đóng ảnh trong thư viện",
      previous: "Ảnh trước",
      next: "Ảnh tiếp theo",
    },
    blog: {
      label: "Blog",
      titleA: "Góc nhìn &",
      titleB: "chia sẻ",
      description:
        "Viết về kiểm thử phần mềm, quy trình QA và những điều mình học được trong công nghệ.",
    },
    contactCta: {
      label: "Liên hệ",
      title: "Cùng làm việc nhé",
      description:
        "Mình luôn sẵn sàng trao đổi về dự án mới, ý tưởng sáng tạo hoặc cơ hội tham gia vào sản phẩm của bạn.",
      button: "Gửi tin nhắn",
    },
    footer: {
      titleA: "Sẵn",
      titleAccent: "sàng",
      titleB: "làm việc",
      titleMuted: "cùng nhau",
      emailLabel: "Địa chỉ email",
      services: "Dịch vụ",
      contact: "Liên hệ",
      copyright: "(c) 2026 Han Han. Made with",
      inVietnam: "tại Việt Nam",
    },
    aboutPage: {
      label: "Về mình",
      titleA: "Tester yêu chất lượng,",
      titleB: "luôn chú ý chi tiết",
      description:
        "Mình là Han Han, sinh viên năm 3 ngành Công nghệ Thông tin, yêu thích kiểm thử phần mềm và đảm bảo chất lượng. Mình tin vào kiểm thử kỹ lưỡng, sự cẩn thận và tinh thần học hỏi liên tục.",
      skillsLabel: "Mình làm gì",
      skillsTitle: "Kỹ năng & chuyên môn",
      journeyLabel: "Hành trình",
      journeyTitle: "Học tập & kinh nghiệm",
    },
    skills: [
      { name: "Lập trình", desc: "Java, Dart, JavaScript" },
      { name: "Backend", desc: "Spring Boot, RESTful API" },
      { name: "Cơ sở dữ liệu", desc: "MySQL" },
      { name: "Frontend", desc: "ReactJS, HTML, CSS" },
      { name: "Mobile", desc: "Flutter (BLoC State Management)" },
      { name: "Công cụ", desc: "Git (GitHub, GitLab), Postman" },
    ],
    timeline: [
      {
        year: "2024 - Hiện tại",
        title: "Sinh viên năm 3 - Công nghệ Thông tin",
        place: "Trường Đại học Công nghệ",
        desc: "Tập trung học kiểm thử phần mềm, quy trình QA và kiểm thử tự động.",
      },
      {
        year: "2023 - 2024",
        title: "Sinh viên năm 2 - Công nghệ Thông tin",
        place: "Trường Đại học Công nghệ",
        desc: "Thực hiện các dự án học tập và học về manual testing, API testing.",
      },
      {
        year: "2022 - 2023",
        title: "Sinh viên năm 1 - Công nghệ Thông tin",
        place: "Trường Đại học Công nghệ",
        desc: "Bắt đầu hành trình lập trình với C/C++, Java và nền tảng web.",
      },
    ],
    projectsPage: {
      label: "Dự án",
      titleA: "Các",
      titleB: "sản phẩm của mình",
      description:
        "Bộ sưu tập dự án thể hiện kỹ năng kiểm thử phần mềm, từ kiểm thử thủ công đến các giải pháp tự động hóa.",
    },
    servicesPage: {
      label: "Dịch vụ",
      titleA: "Mình có thể",
      titleB: "hỗ trợ gì",
      description:
        "Từ lập kế hoạch test đến báo cáo lỗi, mình hỗ trợ các hoạt động kiểm thử để nâng cao chất lượng sản phẩm.",
    },
    contactPage: {
      label: "Liên hệ",
      titleA: "Kết nối",
      titleB: "với mình",
      description:
        "Bạn có dự án muốn trao đổi hoặc chỉ muốn chào một câu? Mình rất vui được lắng nghe.",
      getInTouch: "Thông tin liên hệ",
      info:
        "Bạn có thể liên hệ với mình qua các kênh bên dưới. Mình thường phản hồi trong vòng 24 giờ.",
      email: "Email",
      phone: "Số điện thoại",
      location: "Địa chỉ",
      follow: "Theo dõi mình",
      fullName: "Họ và tên",
      emailAddress: "Địa chỉ email",
      subject: "Tiêu đề",
      message: "Tin nhắn",
      namePlaceholder: "Nguyễn Văn A",
      emailPlaceholder: "ban@example.com",
      subjectPlaceholder: "Trao đổi dự án",
      messagePlaceholder: "Hãy kể mình nghe về dự án của bạn...",
      submit: "Gửi tin nhắn",
      success: "Cảm ơn bạn đã nhắn tin! Mình sẽ phản hồi sớm.",
    },
  },
} as const;

export type Translation = (typeof translations)[Locale];
