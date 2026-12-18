import SubpageLayout from '../../../components/SubpageLayout';
import HtmlArticleEmbed from '../../../components/ui/HtmlArticleEmbed';
import content from './content.json';
import schema from './schema.json';
import { withSocial } from '../../../lib/seo';

export const metadata = withSocial({
  title: 'GPT-6.3 Astra: So baut OpenAI ChatGPT zum Agenten um',
  description: 'GPT-6.3 Astra, Skydive und ChatGPT ohne Work: Was OpenAI ändert, was davon in Deutschland ankommt und worauf du jetzt achten solltest.',
  alternates: { canonical: '/insights/gpt-6-3-astra-chatgpt-agent' },
  openGraph: {
    title: 'GPT-6.3 Astra: So baut OpenAI ChatGPT zum Agenten um',
    description: 'GPT-6.3 Astra, Skydive und ChatGPT ohne Work: Was OpenAI ändert, was davon in Deutschland ankommt und worauf du jetzt achten solltest.',
    url: 'https://startplatz-ai-academy.de/insights/gpt-6-3-astra-chatgpt-agent',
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
      <link rel="stylesheet" href="/insights/gpt-6-3-astra-chatgpt-agent.css" />
      <HtmlArticleEmbed html={content.html} />
    </SubpageLayout>
  );
}
