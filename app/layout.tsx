// import type { Metadata } from "next";
// import { Inter, Manrope } from "next/font/google";
// import AnnouncementBar from "@/components/layout/AnnouncementBar";
// import Navbar from "@/components/layout/Navbar";
// import "./globals.css";

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// const manrope = Manrope({
//   subsets: ["latin"],
//   variable: "--font-manrope",
// });

// // export const metadata: Metadata = {
// //   title: "Shree Tech Pvt. Ltd.",
// //   description: "Technology Partner for Growing Businesses.",
// // };

// export const metadata: Metadata = {
//   metadataBase: new URL("https://shreetech.in"),

//   title: {
//     default: "Shree Tech Pvt. Ltd. | Software Development Company",
//     template: "%s | Shree Tech Pvt. Ltd.",
//   },

//   description:
//     "Shree Tech Pvt. Ltd. builds websites, custom software, AI automation, HRMS, mobile applications and digital marketing solutions for businesses across India.",

//   keywords: [
//     "Shree Tech",
//     "Shree Tech Pvt Ltd",
//     "Software Development",
//     "Website Development",
//     "Web Development Company",
//     "Custom Software",
//     "HRMS",
//     "CRM",
//     "AI Automation",
//     "Digital Marketing",
//     "Mobile App Development",
//     "Satara IT Company",
//     "Maharashtra Software Company",
//   ],

//   authors: [
//     {
//       name: "Shree Tech Pvt. Ltd.",
//     },
//   ],

//   creator: "Shree Tech Pvt. Ltd.",

//   publisher: "Shree Tech Pvt. Ltd.",

//   robots: {
//     index: true,
//     follow: true,
//   },

//   alternates: {
//     canonical: "https://shreetech.in",
//   },

//   openGraph: {
//     type: "website",
//     locale: "en_IN",
//     url: "https://shreetech.in",
//     title: "Shree Tech Pvt. Ltd.",
//     description:
//       "Helping businesses grow with websites, software, AI automation, HRMS and digital marketing.",

//     siteName: "Shree Tech Pvt. Ltd.",

//     images: [
//       {
//         url: "/logo.png",
//         width: 1200,
//         height: 630,
//         alt: "Shree Tech Pvt. Ltd.",
//       },
//     ],
//   },

//   twitter: {
//     card: "summary_large_image",
//     title: "Shree Tech Pvt. Ltd.",
//     description:
//       "Technology Partner for Growing Businesses.",

//     images: ["/logo.png"],
//   },

//   icons: {
//     icon: "/logo.png",
//     shortcut: "/logo.png",
//     apple: "/logo.png",
//   },
// };

// export default function RootLayout({
  
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className={`${inter.variable} ${manrope.variable}`}>
//           <AnnouncementBar />
//             <Navbar />

//         {children}
//       </body>
//     </html>
//   );
// }




import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import OrganizationSchema from "@/components/seo/OrganizationSchema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shreetech.in"),

  title: {
    default:
      "Shree Tech | Software Development, ERP, CRM & Digital Solutions",
    template: "%s | Shree Tech",
  },

  description:
    "Shree Tech is a software development company in Maharashtra providing custom software, ERP, CRM, HRMS, website development, mobile apps, AI automation and digital solutions for businesses across India.",

  applicationName: "Shree Tech",

  authors: [
    {
      name: "Shree Tech Pvt. Ltd.",
      url: "https://shreetech.in",
    },
  ],

  creator: "Shree Tech Pvt. Ltd.",
  publisher: "Shree Tech Pvt. Ltd.",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shreetech.in",
    siteName: "Shree Tech Pvt. Ltd.",

    title:
      "Shree Tech | Software Development, ERP, CRM & Digital Solutions",

    description:
      "Custom software, ERP, CRM, HRMS, websites, mobile apps, AI automation and digital solutions for growing businesses.",

    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Shree Tech Pvt. Ltd.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Shree Tech | Software Development, ERP, CRM & Digital Solutions",

    description:
      "Custom software, ERP, CRM, HRMS, websites and digital solutions for growing businesses.",

    images: ["/logo.png"],
  },

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={`${inter.variable} ${manrope.variable}`}>
          <OrganizationSchema />

        <AnnouncementBar />
        <Navbar />

        {children}
      </body>
    </html>
  );
}