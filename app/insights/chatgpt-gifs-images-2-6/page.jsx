import SubpageLayout from '../../../components/SubpageLayout';
import HtmlArticleEmbed from '../../../components/ui/HtmlArticleEmbed';
import content from './content.json';
import schema from './schema.json';
import { withSocial } from '../../../lib/seo';

export const metadata = withSocial({
  title: 'GIFs mit ChatGPT erstellen: Was Images 2.6 kann',
  description: 'ChatGPT macht mit Images 2.6 GIFs aus Text oder Foto. So nutzt du die Funktion im Job, und das sind Grenzen und Risiken.',
  alternates: { canonical: '/insights/chatgpt-gifs-images-2-6' },
  openGraph: {
    title: 'GIFs mit ChatGPT erstellen: Was Images 2.6 kann',
    description: 'ChatGPT macht mit Images 2.6 GIFs aus Text oder Foto. So nutzt du die Funktion im Job, und das sind Grenzen und Risiken.',
    url: 'https://startplatz-ai-academy.de/insights/chatgpt-gifs-images-2-6',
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
      <link rel="stylesheet" href="/insights/chatgpt-gifs-images-2-6.css" />
      <HtmlArticleEmbed html={content.html} />
    </SubpageLayout>
  );
}
