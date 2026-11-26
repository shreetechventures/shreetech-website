export interface ProductPage {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  description: string;
  metaDescription: string;
  externalUrl?: string;
  /** "service" pages use Service schema instead of SoftwareApplication. */
  kind?: "product" | "service";

  features: string[];
  benefits: string[];

  industries: string[];

  faq: {
    question: string;
    answer: string;
  }[];
}

export const productPages: ProductPage[] = [
  {
    slug: "hrms",

    name: "Sahyog HRMS",

    eyebrow: "HR, Attendance & Payroll Software",

    title:
      "HR, Attendance & Payroll Software Built for Indian Payroll & Labour Laws",

    metaTitle:
      "Sahyog HRMS – HR, Attendance & Payroll Software",

    description:
      "Sahyog HRMS brings attendance from biometric machines, mobile phones and a face kiosk into payroll with PF, ESI, PT and TDS, and puts payslips on every employee's phone.",

    metaDescription:
      "Sahyog HRMS: HR, attendance and payroll software for Indian companies with PF, ESI, PT, LWF, TDS, biometric and GPS attendance.",

    externalUrl: "https://hrms.business/",

    features: [
      "Employee Management",
      "Biometric Attendance",
      "Mobile App with GPS Attendance",
      "Face Attendance Kiosk",
      "Leave Management",
      "Payroll Processing",
      "PF, ESI, PT, LWF & TDS",
      "Payslips on Mobile & Email",
      "Exit & Full-and-Final Settlement",
      "Reports & Analytics",
    ],

    benefits: [
      "Attendance from biometric machines, phones and face kiosks lands in one register",
      "Payroll with PF, ESI, Professional Tax, LWF and TDS built in",
      "Payslips reach every employee's phone as soon as payroll is done",
      "Employees use a mobile app in English, Marathi or Hindi",
      "One record per employee: job, bank, statutory IDs and documents",
      "Clear reports on headcount, attendance, payroll cost and exits",
    ],

    industries: [
      "Manufacturing",
      "Retail",
      "Professional Services",
      "Construction",
      "Startups",
      "SMEs",
    ],

    faq: [
      {
        question: "Is Sahyog HRMS made for Indian payroll?",
        answer:
          "Yes. Sahyog HRMS is built around Indian payroll and labour laws, with PF, ESI, Professional Tax, LWF and TDS handled in payroll.",
      },
      {
        question: "How can employees mark attendance?",
        answer:
          "Attendance can come from biometric machines, the mobile app with GPS, or a face-recognition kiosk, and every punch goes into one register that payroll reads directly.",
      },
      {
        question: "Do employees get payslips on their phones?",
        answer:
          "Yes. Payslips are available in the employee app and by email as soon as payroll is completed. The app supports English, Marathi and Hindi.",
      },
      {
        question: "Does it cover leave, exits and HR letters?",
        answer:
          "Yes. It includes leave policies, balances and approvals, exit and full-and-final settlement, and offer, appointment, experience and relieving letters.",
      },
    ],
  },

  {
    slug: "crm",

    name: "360CRM",

    eyebrow: "All-in-One CRM & Business Suite",

    title:
      "All-in-One CRM for Leads, Campaigns, Attendance & Team Management",

    metaTitle:
      "360CRM – All-in-One CRM & Business Suite in India",

    description:
      "360CRM brings your leads, tasks, attendance, marketing and analytics into one platform, so your team can stop juggling tools and start growing the business.",

    metaDescription:
      "360CRM by Shree Tech: lead management, tasks, attendance, email, SMS and WhatsApp campaigns, team chat, invoices and live dashboards in one CRM platform.",

    externalUrl: "https://360crm.business/",

    features: [
      "Lead Management",
      "Tasks & Todos",
      "Attendance Tracking",
      "Email Campaigns",
      "SMS Campaigns",
      "WhatsApp Campaigns",
      "Team Chat",
      "Invoices & Quotes",
      "Reports & Dashboards",
    ],

    benefits: [
      "Capture leads from web forms, WhatsApp, Facebook ads and manual entry in one pipeline",
      "See who is online and working with login-based attendance",
      "Run email, SMS and WhatsApp campaigns with delivery tracking",
      "Live dashboards for revenue, targets, lead conversion and team performance",
      "Replace several disconnected tools with one platform",
      "Scales from 1 to 100+ users",
    ],

    industries: [
      "Real Estate",
      "Professional Services",
      "Retail",
      "Manufacturing",
      "Education",
      "Startups",
      "SMEs",
    ],

    faq: [
      {
        question: "What is 360CRM?",
        answer:
          "360CRM is an all-in-one CRM and business suite that brings leads, tasks, attendance, marketing campaigns, team chat, invoices and reports into one platform.",
      },
      {
        question: "Where can 360CRM capture leads from?",
        answer:
          "Leads can come in from web forms, WhatsApp, Facebook ads and manual entry into a single pipeline, so follow-ups don't get lost.",
      },
      {
        question: "Can I run marketing campaigns from 360CRM?",
        answer:
          "Yes. You can run email, SMS and WhatsApp campaigns with smart throttling and delivery tracking, and target the right leads.",
      },
      {
        question: "Is 360CRM suitable for small teams?",
        answer:
          "Yes. 360CRM is built for teams from 1 to 100+ users, so it can grow with your business.",
      },
      {
        question: "Can 360CRM track team attendance?",
        answer:
          "Yes. 360CRM includes login-based attendance tracking, so you can see who is online and working alongside leads, tasks and reports.",
      },
      {
        question: "Can I create invoices and quotes in 360CRM?",
        answer:
          "Yes. Invoices and quotes are part of the platform, so sales follow-ups and billing can stay in the same system as your leads.",
      },
      {
        question: "Which businesses use a CRM like 360CRM?",
        answer:
          "360CRM suits real estate, professional services, retail, manufacturing, education, startups and other growing businesses that need one place for leads, tasks and campaigns.",
      },
      {
        question: "How can I try 360CRM or see a demo?",
        answer:
          "Contact Shree Tech Softwares in Satara through the contact page or WhatsApp to arrange a free demo, or visit 360crm.business to learn more.",
      },
    ],
  },

  {
    slug: "digital-business-card",

    name: "TheSmartCard",

    eyebrow: "Smart Digital Business Card",

    title:
      "Digital Business Cards with QR, NFC, Leads, Reviews & Analytics",

    metaTitle:
      "Digital Business Card with QR, NFC & Analytics",

    description:
      "TheSmartCard enables professionals and businesses to share contact information digitally using QR and NFC while supporting lead capture, customer reviews and engagement analytics.",

    metaDescription:
      "Create a smart digital business card with QR, NFC, lead capture, customer reviews and analytics using TheSmartCard by Shree Tech Softwares, Satara.",

    externalUrl: "https://thesmartcard.in/",

    features: [
      "Digital Business Card",
      "QR Sharing",
      "NFC Sharing",
      "Lead Capture",
      "Google Review Collection",
      "Contact Sharing",
      "Growth Dashboard & Analytics",
      "Customer Follow-up",
      "WhatsApp Integration",
      "Smart Business Profile",
    ],

    benefits: [
      "Replace traditional printed visiting cards",
      "Update information without printing new cards",
      "Share contact information instantly",
      "Capture business leads",
      "Encourage customer reviews",
      "Measure engagement",
    ],

    industries: [
      "Business Owners",
      "Sales Professionals",
      "Consultants",
      "Real Estate",
      "Healthcare Professionals",
      "Networking Professionals",
    ],

    faq: [
      {
        question: "What is a digital business card?",
        answer:
          "A digital business card is an online profile that allows people to share contact and business information digitally instead of relying only on printed visiting cards.",
      },
      {
        question: "How does a QR business card work?",
        answer:
          "People can scan the QR code using their phone and instantly open the digital business card containing your contact and business information.",
      },
      {
        question: "Does TheSmartCard support NFC?",
        answer:
          "TheSmartCard can be used with NFC-based sharing to make opening a digital business profile quick and convenient.",
      },
      {
        question: "Can TheSmartCard collect leads?",
        answer:
          "Yes. The platform includes lead capture capabilities that help convert networking interactions into measurable business opportunities.",
      },
      {
        question: "Can I update my card without printing a new one?",
        answer:
          "Yes. Because the card is an online profile, you can change your details at any time and the same QR code or link keeps working.",
      },
      {
        question: "Is TheSmartCard only for individuals?",
        answer:
          "No. It is built for professionals and for businesses that want a smart business profile with contact sharing, lead capture and review collection.",
      },
      {
        question: "Can customers leave Google reviews through the card?",
        answer:
          "Yes. TheSmartCard includes Google review collection, so people you meet can be guided to your review page.",
      },
      {
        question: "What does the analytics dashboard show?",
        answer:
          "The growth dashboard helps you measure engagement with your card, such as how people interact with your profile and the leads you capture.",
      },
      {
        question: "How do I get started with TheSmartCard?",
        answer:
          "Contact Shree Tech Softwares in Satara by phone, WhatsApp or the contact page, or visit thesmartcard.in to see how it works.",
      },
    ],
  },

  {
    slug: "review-management",

    name: "Smart Review System",

    eyebrow: "Online Reputation Management",

    title:
      "Smart Google Review Collection System for Businesses",

    metaTitle:
      "Google Review Management & QR Review System",

    description:
      "Help customers easily reach your Google review page using QR-based review journeys while monitoring engagement through a centralized platform.",

    metaDescription:
      "Collect more Google reviews with QR-based review journeys, engagement analytics and smart reputation management from Shree Tech Softwares, Satara.",

    externalUrl: "https://thesmartcard.in/",

    features: [
      "QR Review Collection",
      "Google Review Integration",
      "Customer Engagement",
      "Smart Routing",
      "Analytics",
      "Dashboard",
    ],

    benefits: [
      "Make review collection easier",
      "Improve customer engagement",
      "Increase visibility of your Google review link",
      "Measure review campaign engagement",
      "Centralize reputation management activities",
    ],

    industries: [
      "Restaurants",
      "Retail",
      "Hotels",
      "Clinics",
      "Salons",
      "Professional Services",
    ],

    faq: [
      {
        question: "How does QR review collection work?",
        answer:
          "Customers scan a QR code and are guided toward the business review experience, making the review process quicker and easier.",
      },
      {
        question: "Can businesses use the system for Google reviews?",
        answer:
          "Yes. The system can help businesses direct customers toward their Google review presence.",
      },
      {
        question: "Who builds the Smart Review System?",
        answer:
          "The Smart Review System is built by Shree Tech Softwares in Satara, Maharashtra, as part of the TheSmartCard platform.",
      },
      {
        question: "Which businesses benefit from QR review collection?",
        answer:
          "Restaurants, retail shops, hotels, clinics, salons and professional services benefit most, because customers can scan the code right after their visit.",
      },
      {
        question: "Can I see how my review campaign is performing?",
        answer:
          "Yes. The dashboard and analytics show engagement with your review QR codes, so you can see how many customers are being guided to your review page.",
      },
      {
        question: "How do I get a review QR code for my business?",
        answer:
          "Contact Shree Tech Softwares through the contact page or WhatsApp, or visit thesmartcard.in, and we will help you set up your review journey.",
      },
    ],
  },

  {
    slug: "chatlynk",

    name: "ChatLynk",

    eyebrow: "WhatsApp Bulk Messaging & Automation",

    title:
      "WhatsApp Bulk Sender & Automation with ₹0 Per-Message Cost",

    metaTitle:
      "ChatLynk – WhatsApp Bulk Messaging & Automation",

    description:
      "ChatLynk is a WhatsApp bulk sender and automation platform for sending campaigns to thousands of contacts with send pacing, message variation, auto-responders and contact management, with no per-message cost.",

    metaDescription:
      "ChatLynk by Shree Tech: WhatsApp bulk messaging and automation with ₹0 per-message cost, campaigns, auto-responder and chatbot.",

    externalUrl: "https://chatlynk.in/",

    features: [
      "WhatsApp Bulk Messaging",
      "Send Pacing & Anti-Ban Delay Timer",
      "Message Variation (Spintax)",
      "Auto-Responder & Chatbot",
      "Contact & Tag Management",
      "Scheduled Campaigns",
      "Multiple WhatsApp Accounts",
      "Link & QR Generator",
    ],

    benefits: [
      "Send targeted campaigns to thousands of contacts in one click",
      "Unlimited messages with ₹0 per-message cost",
      "Control send timing and vary your message text so campaigns look natural",
      "Automate replies around the clock with keyword-triggered responses and chatbots",
      "Import contacts by CSV, organise them with tags and blacklist unwanted numbers",
      "Track campaign progress: sent, delivered, read and pending",
    ],

    industries: [
      "Retail",
      "Education & Coaching",
      "Healthcare & Clinics",
      "Salons & Wellness",
      "Real Estate",
      "Restaurants",
      "Service Businesses",
    ],

    faq: [
      {
        question: "What is ChatLynk?",
        answer:
          "ChatLynk is a WhatsApp bulk sender and automation platform from Shree Tech for running campaigns, automating replies and managing contacts.",
      },
      {
        question: "Is there a cost per message?",
        answer:
          "No. ChatLynk plans include unlimited messages with ₹0 per-message cost. Plans are subscription-based and start with a free trial. See chatlynk.in for current plans.",
      },
      {
        question: "Can I automate replies to customers?",
        answer:
          "Yes. You can set keyword-triggered auto-responses, and higher plans add chatbots that respond to customers around the clock.",
      },
      {
        question: "Can I import my contacts and organise them?",
        answer:
          "Yes. You can import contacts via CSV, organise them with custom tags and blacklist unwanted numbers.",
      },
      {
        question: "Can I schedule WhatsApp campaigns in advance?",
        answer:
          "Yes. ChatLynk supports scheduled campaigns, so you can plan messages for the right time instead of sending everything at once.",
      },
      {
        question: "Can I connect more than one WhatsApp account?",
        answer:
          "Yes. ChatLynk supports multiple WhatsApp accounts, which helps teams and businesses with more than one number.",
      },
      {
        question: "How does ChatLynk help avoid sending too fast?",
        answer:
          "It includes send pacing and a delay timer so you control how quickly messages go out, and message variation so each message is not identical. No tool can guarantee how WhatsApp will treat an account, so follow WhatsApp's rules and message only people who expect to hear from you.",
      },
      {
        question: "Can I track how my campaign performed?",
        answer:
          "Yes. You can follow campaign progress with sent, delivered, read and pending counts.",
      },
    ],
  },

  {
    slug: "custom-development",

    kind: "service",

    name: "Custom Mobile App & Software Development",

    eyebrow: "Custom Development Services",

    title:
      "Custom Mobile App & Software Development Built Around Your Business",

    metaTitle:
      "Custom Mobile App & Software Development in India",

    description:
      "Need something that off-the-shelf software can't do? Shree Tech designs and builds custom mobile apps, web applications and business software tailored to your workflows, and supports them after launch.",

    metaDescription:
      "Custom mobile apps and business software built in Satara, Maharashtra: Android, iOS, web platforms, ERP, CRM and integrations.",

    features: [
      "Android & iOS Mobile Apps",
      "Custom Web Applications",
      "ERP, CRM & HRMS Systems",
      "WhatsApp & API Integrations",
      "UI / UX Design",
      "Cloud Deployment",
      "Maintenance & Support",
      "AI & Automation Features",
    ],

    benefits: [
      "Software that matches how your business actually works",
      "One team for design, development, launch and support",
      "Scalable foundations that grow with your business",
      "Integrations with the tools you already use",
      "Clear scope and transparent quotation before we start",
      "Ongoing improvements after go-live",
    ],

    industries: [
      "Startups",
      "Manufacturing",
      "Retail & E-commerce",
      "Healthcare",
      "Education",
      "Professional Services",
      "SMEs",
    ],

    faq: [
      {
        question: "What kind of mobile apps and software can you build?",
        answer:
          "We build Android and iOS apps, web applications and business systems such as ERP, CRM and HRMS, designed around your requirements.",
      },
      {
        question: "How does the process work?",
        answer:
          "We start by understanding your business and requirements, share a proposal and quotation, then design, develop, test and launch the solution, and continue to support it afterwards.",
      },
      {
        question: "Can you add features or integrations to software I already use?",
        answer:
          "Yes. We can extend existing systems and connect them with tools such as WhatsApp messaging, payment gateways and other APIs.",
      },
      {
        question: "How do I get a quotation?",
        answer:
          "Send us your requirements through the contact page or WhatsApp. After a short discussion, we'll share a transparent quotation.",
      },
    ],
  },

  {
    slug: "erp",

    name: "Shree ERP",

    eyebrow: "Enterprise Resource Planning",

    title:
      "ERP Software for Centralized Business Operations & Workflow Management",

    metaTitle:
      "ERP Software Development & Implementation",

    description:
      "Shree Tech develops ERP solutions that connect business processes, workflows, reporting and operational information within a centralized software platform.",

    metaDescription:
      "ERP software development and implementation for businesses looking to centralize operations, workflows, reporting and business information.",

    features: [
      "Business Process Management",
      "Workflow Automation",
      "Centralized Data",
      "Reports",
      "Operational Dashboards",
      "Role-Based Access",
      "Custom Modules",
      "Business Analytics",
    ],

    benefits: [
      "Reduce disconnected business processes",
      "Improve operational visibility",
      "Reduce duplicate data entry",
      "Centralize business information",
      "Automate repetitive workflows",
      "Improve management reporting",
    ],

    industries: [
      "Manufacturing",
      "Distribution",
      "Retail",
      "Construction",
      "Professional Services",
      "SMEs",
    ],

    faq: [
      {
        question: "What is ERP software?",
        answer:
          "ERP software connects multiple business operations and data within one centralized platform to improve workflow visibility and operational control.",
      },
      {
        question: "Does Shree Tech develop custom ERP solutions?",
        answer:
          "Yes. Shree Tech develops business software and ERP solutions based on operational requirements and business workflows.",
      },
      {
        question: "What is Shree ERP?",
        answer:
          "Shree ERP is an ERP solution from Shree Tech Softwares that connects business processes, workflows, reports and operational information in one centralised platform.",
      },
      {
        question: "Can the ERP be customised to my business?",
        answer:
          "Yes. The platform supports custom modules, workflow automation and role-based access, so it can be shaped around how your business actually works.",
      },
      {
        question: "Can different team members see different information?",
        answer:
          "Yes. Role-based access lets you decide which people can see and change which parts of the system.",
      },
      {
        question: "How do I get an ERP quotation?",
        answer:
          "Share your requirements through the contact page or WhatsApp. After a short discussion, Shree Tech Softwares in Satara will propose a solution and a transparent quotation.",
      },
    ],
  },
];

export function getProductPage(slug: string) {
  return productPages.find((product) => product.slug === slug);
}