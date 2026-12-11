import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google';
import StyledComponentsRegistry from '../lib/registry';
import CalendlyWidget from '../components/CalendlyWidget';
// KI-Assistent „Kim“ (ElevenLabs) seit 11.11.2026 abgeschaltet. Reaktivieren: Import + Mount unten wieder einkommentieren UND den ElevenLabs-Abschnitt in /datenschutz wiederherstellen (siehe Commit ea86b7e).
// import KimAssistantLauncher from '../components/KimAssistantLauncher';
import CookieConsent from '../components/CookieConsent';

/* Consent Mode v2: Defaults (alles denied) MÜSSEN vor gtm.js/gtag.js in den
   dataLayer. Läuft als synchrones Inline-Script im <head>; eine gespeicherte
   Nutzerwahl (localStorage) wird sofort wieder angewendet, damit
   wiederkehrende Besucher ohne Banner-Flackern korrekt gemessen werden. */
const consentDefaultScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    analytics_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    personalization_storage: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  try {
    var c = JSON.parse(localStorage.getItem('aia_consent_v1'));
    if (c) {
      gtag('consent', 'update', {
        analytics_storage: c.analytics ? 'granted' : 'denied',
        ad_storage: c.marketing ? 'granted' : 'denied',
        ad_user_data: c.marketing ? 'granted' : 'denied',
        ad_personalization: c.marketing ? 'granted' : 'denied',
        personalization_storage: (c.analytics || c.marketing) ? 'granted' : 'denied'
      });
    }
  } catch (e) {}
`;

export const metadata = {
  title: {
    default: 'Geförderte KI-Weiterbildung — praxisnah & zertifiziert',
    template: '%s | STARTPLATZ AI Academy',
  },
  description:
    'KI-Weiterbildung mit AZAV-Zertifizierung. Bis zu 100% gefördert mit Bildungsgutschein. KI-Manager/in in Vollzeit und Teilzeit & AI Automation Engineer. Online oder vor Ort in Köln.',
  keywords:
    'KI Weiterbildung, KI Weiterbildung Deutschland, KI Weiterbildung gefördert, Bildungsgutschein KI, KI Manager Weiterbildung, KI Manager Zertifikat, AZAV KI Kurs, AI Bootcamp, KI Kurs online, Künstliche Intelligenz Kurs, STARTPLATZ, n8n Kurs, Prompt Engineering, KI Schulung Unternehmen, geförderte Weiterbildung, Cert-IT Zertifizierung, KI Weiterbildung berufsbegleitend',
  authors: [{ name: 'STARTPLATZ AI Academy' }],
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  metadataBase: new URL('https://startplatz-ai-academy.de'),
  alternates: { canonical: '/' },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-purple-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-purple-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-purple-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-purple-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon-purple.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'STARTPLATZ AI Academy',
    title: 'KI-Weiterbildung mit Zertifikat | STARTPLATZ AI Academy',
    description:
      'KI-Weiterbildung mit Zertifikat. AZAV-zertifiziert, bis zu 100% gefördert. KI-Manager/in in Vollzeit und Teilzeit & AI Automation Engineer.',
    url: 'https://startplatz-ai-academy.de/',
    images: [
      {
        url: 'https://res.cloudinary.com/startplatz/image/upload/v1776469608/ai-hub/website/AI-Academy-Website-Images/team-gruppenfoto.png',
        width: 1200,
        height: 630,
        alt: 'STARTPLATZ AI Academy Team – Gruppenfoto',
      },
    ],
    locale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KI-Weiterbildung mit Zertifikat | STARTPLATZ AI Academy',
    description:
      'KI-Weiterbildung mit Zertifikat. AZAV-zertifiziert, bis zu 100% gefördert. Online oder vor Ort in Köln.',
    images: [
      {
        url: 'https://res.cloudinary.com/startplatz/image/upload/v1776469608/ai-hub/website/AI-Academy-Website-Images/team-gruppenfoto.png',
        alt: 'STARTPLATZ AI Academy Team – Gruppenfoto',
      },
    ],
  },
  other: {
    'theme-color': '#7C3AED',
    'color-scheme': 'light',
    'business-profile-verification': 'BiqCIa4zU8g6x4QgDDpuAyY4V344hgMWCcWT4Ea1qkM',
  },
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'STARTPLATZ AI Academy',
    url: 'https://startplatz-ai-academy.de/',
    logo: 'https://res.cloudinary.com/startplatz/image/upload/ai-hub/website/AI-Academy%20Logos/png/logo-full-color-on-light-800w.png',
    description:
      'AZAV-zugelassene KI-Weiterbildungen (KI-Manager/in in Vollzeit und Teilzeit, AI Automation Engineer) und KI-Schulungen für Unternehmen. Online oder vor Ort in Köln.',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'Im Mediapark 5',
        addressLocality: 'Köln',
        postalCode: '50670',
        addressCountry: 'DE',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Düsseldorf',
        addressCountry: 'DE',
      },
    ],
    telephone: '+4922196881273',
    email: 'academy@startplatz.de',
    sameAs: [
      'https://www.linkedin.com/company/sp-ai-academy',
      'https://www.instagram.com/startplatz_ai_academy',
      'https://www.youtube.com/@Startplatz_AI_Academy',
    ],
    offers: {
      '@type': 'Offer',
      category: 'KI-Weiterbildung',
      description: '100 % förderfähig mit Bildungsgutschein',
      areaServed: {
        '@type': 'Place',
        name: 'Nordrhein-Westfalen, Deutschland',
      },
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'STARTPLATZ AI Academy',
    url: 'https://startplatz-ai-academy.de/',
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <GoogleTagManager gtmId="GTM-MJCL3ZS9" />
      <GoogleAnalytics gaId="G-20XFNS5WZY" />
      <head>
        {/* Consent Mode v2 Defaults – muss VOR GTM/GA ausgeführt werden */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript }} />
        {/* Preconnect */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://reinhart1010.github.io" />

        {/* Fonts – Aileron (display/headings), Inter (body), JetBrains Mono (code) */}
        <link
          href="https://reinhart1010.github.io/aileron/aileron.lite.css"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />

        {/* JSON-LD */}
        {jsonLd.map((data, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}

        {/* Inline critical CSS for preloader / base reset */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
              html { scroll-behavior: smooth; }
              body {
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                background: #FFFFFF;
                color: #111827;
                overflow-x: hidden;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
              }
              #__next { min-height: 100vh; }
              .preloader {
                position: fixed; inset: 0; z-index: 10000;
                background: #FFFFFF;
                display: flex; align-items: center; justify-content: center;
              }
              .preloader-ring {
                width: 48px; height: 48px;
                border: 3px solid rgba(124, 58, 237, 0.15);
                border-top-color: #7C3AED;
                border-radius: 50%;
                animation: spin 0.8s linear infinite;
              }
              @keyframes spin { to { transform: rotate(360deg); } }
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <StyledComponentsRegistry>
          {children}
          <CookieConsent />
        </StyledComponentsRegistry>
        <CalendlyWidget />
        {/* ElevenLabs-Assistent „Kim“ abgeschaltet (11.11.2026):
        <KimAssistantLauncher agentId="agent_7801kphmjab6fmk921djmyxcz10x" /> */}
      </body>
    </html>
  );
}
