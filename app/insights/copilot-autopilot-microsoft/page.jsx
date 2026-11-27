import SubpageLayout from '../../../components/SubpageLayout';
import HtmlArticleEmbed from '../../../components/ui/HtmlArticleEmbed';
import content from './content.json';
import schema from './schema.json';
import { withSocial } from '../../../lib/seo';

export const metadata = withSocial({
  title: 'Copilot Autopilot: Was der KI-Agent von Microsoft kann',
  description: 'Microsoft Copilot bekommt mit Autopilot einen KI-Agenten für Routineaufgaben. Was er kann, wie Firmen ihn kontrollieren und was Office in Copilot bringt.',
  alternates: { canonical: '/insights/copilot-autopilot-microsoft' },
  openGraph: {
    title: 'Copilot Autopilot: Was der KI-Agent von Microsoft kann',
    description: 'Microsoft Copilot bekommt mit Autopilot einen KI-Agenten für Routineaufgaben. Was er kann, wie Firmen ihn kontrollieren und was Office in Copilot bringt.',
    url: 'https://startplatz-ai-academy.de/insights/copilot-autopilot-microsoft',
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
      <link rel="stylesheet" href="/insights/copilot-autopilot-microsoft.css" />
      <HtmlArticleEmbed html={content.html} />
    </SubpageLayout>
  );
}
