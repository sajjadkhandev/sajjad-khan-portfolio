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
  title: 'Sajjad Khan | Full-Stack MERN Developer Portfolio',
  description:
    'Sajjad Khan is a Full-Stack MERN Developer in Karachi, Pakistan (Saylani SMIT), building modern, responsive, and scalable web applications with React.js, Node.js, Express.js, and MongoDB.',
  keywords: [
    'Sajjad Khan Full-Stack MERN Developer',
    'Sajjad Wazir Portfolio',
    'MERN Stack Developer Pakistan',
    'Web Developer Karachi',
    'React Developer Pakistan',
    'Sajjad Khan',
    'Full-Stack MERN Developer',
    'Saylani SMIT',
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
    siteName: 'Sajjad Khan Portfolio',
    locale: 'en_US',
    title: 'Sajjad Khan | Full-Stack MERN Developer',
    description:
      'Full-Stack MERN Developer from Karachi, Pakistan. Explore live MERN web applications, technical skills, and services.',
    images: [
      {
        url: '/images/sajjad-portrait.jpg',
        alt: 'Sajjad Khan - Full-Stack MERN Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sajjad Khan | Full-Stack MERN Developer',
    description:
      'Full-Stack MERN Developer from Karachi, Pakistan. Explore live MERN web applications, technical skills, and services.',
    images: ['/images/sajjad-portrait.jpg'],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='24' fill='%23080C0A'/><rect x='4' y='4' width='92' height='92' rx='20' fill='none' stroke='%2300E676' stroke-width='4'/><text x='50' y='64' font-family='monospace' font-size='44' font-weight='bold' text-anchor='middle' fill='%23FFFFFF'>S<tspan fill='%2300E676'>K</tspan></text></svg>",
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': 'https://sajjad-wazir-portfolio.vercel.app/#profilepage',
      url: 'https://sajjad-wazir-portfolio.vercel.app/',
      name: 'Sajjad Khan | Full-Stack MERN Developer Portfolio',
      description:
        'Official portfolio of Sajjad Khan, a Full-Stack MERN Developer from Karachi, Pakistan.',
      inLanguage: 'en',
      mainEntity: {
        '@id': 'https://sajjad-wazir-portfolio.vercel.app/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://sajjad-wazir-portfolio.vercel.app/#person',
      name: 'Sajjad Khan',
      url: 'https://sajjad-wazir-portfolio.vercel.app/',
      image: 'https://sajjad-wazir-portfolio.vercel.app/images/sajjad-portrait.jpg',
      jobTitle: 'Full-Stack MERN Developer',
      description:
        'Full-Stack MERN Developer trained at Saylani Mass IT Training (SMIT), based in Karachi, Pakistan with Waziristan roots.',
      email: 'mailto:sajjadwazir4459@gmail.com',
      telephone: '+92-306-9122770',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karachi',
        addressRegion: 'Sindh',
        addressCountry: 'PK',
      },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Saylani Mass IT Training (SMIT)',
      },
      knowsAbout: [
        'MERN Stack',
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JavaScript ES6+',
        'Tailwind CSS',
        'REST APIs',
        'JWT Authentication',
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
        <meta name="theme-color" content="#080C0A" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#ffffff] dark:bg-[#080C0A] text-slate-900 dark:text-[#FFFFFF] antialiased selection:bg-[#16A34A]/20 selection:text-[#16A34A] dark:selection:bg-[#00E676]/25 dark:selection:text-[#00E676] min-h-screen overflow-x-hidden transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
