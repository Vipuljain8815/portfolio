const portfolioData = {
  personal: {
    name: "Vipul Jain",
    title: "Senior Software Engineer",
    heroTitle: [
      "Senior Software Engineer specializing ",
      "in Flutter",
      "<br/> & Mobile Architecture.",
    ],
    description:
      "Hi, I'm <strong>Vipul Jain</strong>, a Senior Software Engineer with <span id='years-exp-desc'></span>+ years of experience. I specialize in building scalable, high-performance applications using Flutter, Dart, and Clean Architecture. I am passionate about mobile architecture, cross-functional collaboration, and mentoring teams to deliver production-grade applications that scale seamlessly.",
    careerStartDate: "2019-06-01",
    stats: [
      { number: "dynamic", label: "Years of Experience", id: "years-exp-stat" },
      { number: "1M+", label: "Users Handled" },
      { number: "5+", label: "Major Enterprise Apps" },
    ],
    footer: {
      education: "B.E. in Computer Science | Gyan Sagar College of Engineering",
      phone: "+91-8815148099",
      email: "montyvipul@gmail.com",
      location: "Bangalore, India",
    },
  },
  links: {
    cv: "https://drive.google.com/file/d/12YTkjn-bVM1m26fZHSMUUoU4Bvt1-ALL/view?usp=drive_link",
    linkedin: "https://linkedin.com/in/vipul-jain-683b0a142",
    github: "https://github.com/Vipuljain8815",
    naukri: "https://www.naukri.com/mnjuser/profile",
    email: "montyvipul@gmail.com",
  },
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Paiteq Private Limited, Bangalore",
      duration: "Jan 2022 – Present",
      responsibilities: [
        "Architected scalable mobile applications using Clean Architecture and Riverpod, ensuring 99.9% crash-free sessions.",
        "Led a team of 5+ Flutter developers, mentoring juniors, optimizing delivery workflows, and conducting code reviews.",
        "Implemented robust CI/CD pipelines (GitHub Actions, Fastlane) automating testing and reducing deployment time by ~40%.",
        "Spearheaded major architectural decisions and integrated complex APIs, enhancing overall app stability and performance.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Paiteq Private Limited, Bangalore",
      duration: "June 2019 – Dec 2021",
      responsibilities: [
        "Developed cross-platform mobile applications using Flutter and Dart from scratch to production.",
        "Optimized UI rendering and API calls, significantly reducing UI lag by ~30% for a smoother user experience.",
        "Integrated third-party SDKs, payment gateways (Stripe, Apple Pay), and real-time backend services like Firebase.",
        "Collaborated closely with designers and product managers to deliver pixel-perfect, responsive UI designs.",
      ],
    },
  ],
  skills: [
    {
      category: "Core & Architecture",
      tags: [
        "Flutter",
        "Dart",
        "Mobile Development",
        "Clean Architecture",
        "MVVM",
        "Riverpod",
        "BLoC",
        "GetX",
      ],
    },
    {
      category: "Backend, APIs & Realtime",
      tags: [
        "REST APIs",
        "GraphQL",
        "Firebase",
        "Supabase",
        "WebSockets",
        "LiveKit",
      ],
    },
    {
      category: "Payments & Databases",
      tags: [
        "Stripe",
        "Razorpay",
        "Apple Pay",
        "Google Pay",
        "Hive",
        "SharedPreferences",
      ],
    },
    {
      category: "Tools & Practices",
      tags: [
        "Git & GitHub",
        "CI/CD (Fastlane)",
        "Performance Optimization",
        "Agile Methodology",
      ],
    },
  ],
  projects: [
    {
      category: "Telecom",
      title: "AirtelTigo",
      description:
        "Engineered a high-scale telecom application using Flutter, supporting over 1M users with high availability and stable performance under heavy load.",
      techStack: ["Flutter", "Scale", "Performance"],
      links: [
        {
          url: "https://play.google.com/store/apps/details?id=com.airteltigo.app",
          label: "Play Store",
        },
        {
          url: "https://apps.apple.com/in/app/at-mobile-app/id1476398971",
          label: "App Store",
        },
      ],
    },
    {
      category: "Social Network",
      title: "Nyburs",
      description:
        "Delivered a scalable platform with real-time chat, live streaming (LiveKit), media sharing, deep linking, and push notifications for 100K+ users.",
      techStack: ["LiveKit", "OneSignal", "Realtime"],
      links: [
        {
          url: "https://play.google.com/store/apps/details?id=com.nyburs.app",
          label: "Play Store",
        },
        {
          url: "https://apps.apple.com/in/app/nyburs-hyperlocal-social-app/id6550898228",
          label: "App Store",
        },
      ],
    },
    {
      category: "Event Booking",
      title: "DesiPass",
      description:
        "Developed an event booking platform with search functionality, dynamic ticket status logic, and incorporated complex payment systems.",
      techStack: ["Supabase", "GraphQL", "Payments"],
      links: [
        {
          url: "https://play.google.com/store/search?q=DesiPass",
          label: "Play Store",
        },
        {
          url: "https://apps.apple.com/app/desipass/id6444855013",
          label: "App Store",
        },
      ],
    },
    {
      category: "Food Delivery",
      title: "WeNock",
      description:
        "Designed a multi-role system (Customer, Delivery, Vendor) with offline support using Hive and streamlined order flow for efficiency.",
      techStack: ["Hive", "Multi-App", "Offline Sync"],
      links: [],
    },
    {
      category: "Health & Wellness",
      title: "Superbrains",
      description:
        "Created a gamified health platform with community tracking, real-time chat, and multi-language support. Awarded 'Digital for Good'.",
      techStack: ["Gamification", "Chat", "Multi-Lang"],
      links: [
        {
          url: "https://play.google.com/store/apps/details?id=com.angrynerds.superbrains",
          label: "Play Store",
        },
        {
          url: "https://apps.apple.com/in/app/superbrains/id1190092626",
          label: "App Store",
        },
      ],
    },
    {
      category: "E-Commerce",
      title: "Grocery App",
      description:
        "A comprehensive grocery shopping application with seamless cart management and product catalog.",
      techStack: ["Flutter", "E-Commerce"],
      links: [
        {
          url: "https://github.com/Vipuljain8815/grocery_app",
          label: "View on GitHub",
        },
      ],
    },
    {
      category: "Management",
      title: "AI Event & Wedding Management",
      description:
        "An AI-powered platform for organizing and managing events and weddings efficiently.",
      techStack: ["AI", "Management", "Flutter"],
      links: [
        {
          url: "https://github.com/Vipuljain8815/AI-Event-and-Wedding-Management",
          label: "View on GitHub",
        },
      ],
    },
    {
      category: "Automation",
      title: "Auto Applier Jobs",
      description:
        "An automated bot designed to streamline job applications on platforms like LinkedIn and Naukri.",
      techStack: ["Python", "Automation", "Bot"],
      links: [
        {
          url: "https://github.com/Vipuljain8815/unified_job_applier",
          label: "View on GitHub",
        },
      ],
    },
    {
      category: "E-Commerce",
      title: "VG Mart",
      description:
        "A robust online marketplace solution handling products, inventory, and secure transactions.",
      techStack: ["Flutter", "Marketplace"],
      links: [
        {
          url: "https://github.com/Vipuljain8815/vg_mart",
          label: "View on GitHub",
        },
        { url: "https://vgmartllp.in/", label: "Website" },
      ],
    },
  ],
};
