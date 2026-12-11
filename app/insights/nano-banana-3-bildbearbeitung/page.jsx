import SubpageLayout from '../../../components/SubpageLayout';
import HtmlArticleEmbed from '../../../components/ui/HtmlArticleEmbed';
import content from './content.json';
import schema from './schema.json';
import { withSocial } from '../../../lib/seo';

export const metadata = withSocial({
  title: 'Nano Banana 3: So bearbeitest du Bilder in Ebenen',
  description: 'Nano Banana 3 von Google bearbeitet Bilder gezielt und zerlegt Motive in Ebenen. Was das Modell kann, wo du es nutzt und wo die Grenzen liegen.',
  alternates: { canonical: '/insights/nano-banana-3-bildbearbeitung' },
  openGraph: {
    title: 'Nano Banana 3: So bearbeitest du Bilder in Ebenen',
    description: 'Nano Banana 3 von Google bearbeitet Bilder gezielt und zerlegt Motive in Ebenen. Was das Modell kann, wo du es nutzt und wo die Grenzen liegen.',
    url: 'https://startplatz-ai-academy.de/insights/nano-banana-3-bildbearbeitung',
    type: 'article',
  },
});

export default function Page() {
  return (
    <SubpageLayout>
      {/* BlogPosting + FAQPage für Suche und KI-Antworten */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <link rel="stylesheet" href="/insights/nano-banana-3-bildbearbeitung.css" />
      <HtmlArticleEmbed html={content.html} />
    </SubpageLayout>
  );
}
