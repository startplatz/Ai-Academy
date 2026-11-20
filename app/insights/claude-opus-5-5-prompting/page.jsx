import SubpageLayout from '../../../components/SubpageLayout';
import HtmlArticleEmbed from '../../../components/ui/HtmlArticleEmbed';
import content from './content.json';
import schema from './schema.json';
import { withSocial } from '../../../lib/seo';

export const metadata = withSocial({
  title: 'Claude Opus 5.5 prompten: Was du weglassen kannst',
  description: 'Claude Opus 5.5 ist Standardmodell. Warum „think hard“ überflüssig ist, welche Effort-Stufe reicht und wie du Aufgaben besser formulierst.',
  alternates: { canonical: '/insights/claude-opus-5-5-prompting' },
  openGraph: {
    title: 'Claude Opus 5.5 prompten: Was du weglassen kannst',
    description: 'Claude Opus 5.5 ist Standardmodell. Warum „think hard“ überflüssig ist, welche Effort-Stufe reicht und wie du Aufgaben besser formulierst.',
    url: 'https://startplatz-ai-academy.de/insights/claude-opus-5-5-prompting',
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
      <link rel="stylesheet" href="/insights/claude-opus-5-5-prompting.css" />
      <HtmlArticleEmbed html={content.html} />
    </SubpageLayout>
  );
}
