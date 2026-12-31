import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://sajjad-wazir-portfolio.vercel.app'),
  title: 'Sajjad Khan (Sajjad Waziristani) | Full-Stack MERN Developer',
  description:
    'Sajjad Khan (Sajjad Waziristani) is a Full-Stack MERN Developer in Karachi, Pakistan, building fast, responsive web apps with React, Node.js, Express & MongoDB.',
  keywords: [
    'Sajjad Khan',
    'Sajjad Waziristani',
    'Sajjad Khan MERN Developer',
    'Full Stack Developer Karachi',
    'Sajjad Waziristani Portfolio',
    'MERN Stack Developer',
    'React.js Developer',
    'Node.js Developer',
    'Express.js',
    'MongoDB',
    'Karachi',
    'Pakistan',
  ],
  authors: [{ name: 'Sajjad Khan' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'b7mUuctwtTJUCLKGbsGvEy2us6P0K3Tp17Pm9TmJX4E',
  },
  alternates: {
    canonical: 'https://sajjad-wazir-portfolio.vercel.app/',
  },
  openGraph: {
    type: 'website',
    url: 'https://sajjad-wazir-portfolio.vercel.app/',
    siteName: 'Sajjad Waziristani Portfolio',
    locale: 'en_US',
    title: 'Sajjad Khan (Sajjad Waziristani) | Full-Stack MERN Developer',
    description:
      'Full-Stack MERN Developer from Karachi, Pakistan. Explore production web applications, skills, and experience built with React.js, Node.js, Express.js, and MongoDB.',
    images: [
      {
        url: '/images/sajjad-portrait.jpg',
        alt: 'Sajjad Khan (Sajjad Waziristani) - Full-Stack MERN Developer from Karachi, Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sajjad Khan (Sajjad Waziristani) | Full-Stack MERN Developer',
    description:
      'Full-Stack MERN Developer from Karachi, Pakistan. Explore production web applications, skills, and experience built with React.js, Node.js, Express.js, and MongoDB.',
    images: ['/images/sajjad-portrait.jpg'],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='24' fill='%232a9d8f'/><path d='M30 35 L15 50 L30 65' stroke='%23ffffff' stroke-width='8' stroke-linecap='round' stroke-linejoin='round' fill='none'/><path d='M70 35 L85 50 L70 65' stroke='%231DCD9F' stroke-width='8' stroke-linecap='round' stroke-linejoin='round' fill='none'/><line x1='58' y1='30' x2='42' y2='70' stroke='%23FFFFFF' stroke-width='7' stroke-linecap='round'/></svg>",
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': 'https://sajjad-wazir-portfolio.vercel.app/#profilepage',
      url: 'https://sajjad-wazir-portfolio.vercel.app/',
      name: 'Sajjad Khan (Sajjad Waziristani) | Full-Stack MERN Developer Portfolio',
      description:
        'Official portfolio of Sajjad Khan (Sajjad Waziristani), a Full-Stack MERN Developer from Karachi, Pakistan.',
      inLanguage: 'en',
      mainEntity: {
        '@id': 'https://sajjad-wazir-portfolio.vercel.app/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://sajjad-wazir-portfolio.vercel.app/#person',
      name: 'Sajjad Khan',
      alternateName: 'Sajjad Waziristani',
      url: 'https://sajjad-wazir-portfolio.vercel.app/',
      image: 'https://sajjad-wazir-portfolio.vercel.app/images/sajjad-portrait.jpg',
      jobTitle: 'Full-Stack MERN Developer',
      description:
        'Full-Stack MERN Developer based in Karachi, Pakistan (originally from Waziristan), building modern, responsive, and scalable web applications using React.js, Node.js, Express.js, and MongoDB.',
      email: 'mailto:sajjadwazir4459@gmail.com',
      telephone: '+92-306-9122770',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karachi',
        addressRegion: 'Sindh',
        addressCountry: 'PK',
      },
      homeLocation: {
        '@type': 'Place',
        name: 'Karachi, Pakistan',
      },
      knowsAbout: [
        'MERN Stack',
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JavaScript',
        'Tailwind CSS',
        'REST APIs',
        'Full-Stack Web Development',
      ],
      sameAs: [
        'https://github.com/sajjadkhandev',
        'https://www.linkedin.com/in/sajjad-wazir-251a20361/',
      ],
    },
  ],
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = theme;
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <meta name="theme-color" content="#080d1a" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#ffffff] dark:bg-[#080d1a] text-slate-900 dark:text-slate-100 antialiased selection:bg-[#2a9d8f]/20 selection:text-[#2a9d8f] dark:selection:bg-[#10e870]/25 dark:selection:text-[#10e870] min-h-screen overflow-x-hidden transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
