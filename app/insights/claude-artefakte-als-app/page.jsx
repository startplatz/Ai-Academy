import SubpageLayout from '../../../components/SubpageLayout';
import HtmlArticleEmbed from '../../../components/ui/HtmlArticleEmbed';
import content from './content.json';
import schema from './schema.json';
import { withSocial } from '../../../lib/seo';

export const metadata = withSocial({
  title: 'Claude-Artefakte als App: So funktioniert Install as app',
  description: 'Mit Install as app machst du Claude-Artefakte zu Desktop-Apps für Mac und Windows. So geht die Installation und das gilt bei Berechtigungen.',
  alternates: { canonical: '/insights/claude-artefakte-als-app' },
  openGraph: {
    title: 'Claude-Artefakte als App: So funktioniert Install as app',
    description: 'Mit Install as app machst du Claude-Artefakte zu Desktop-Apps für Mac und Windows. So geht die Installation und das gilt bei Berechtigungen.',
    url: 'https://startplatz-ai-academy.de/insights/claude-artefakte-als-app',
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
      <link rel="stylesheet" href="/insights/claude-artefakte-als-app.css" />
      <HtmlArticleEmbed html={content.html} />
    </SubpageLayout>
  );
}
