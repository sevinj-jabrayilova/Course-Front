import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

interface TopicTestPageProps {
  params: Promise<{ slug: string }>;
}

export default async function TopicTestPage({ params }: TopicTestPageProps) {
  const { slug } = await params;
  return (
    <ComingSoonCard
      title={az.pages.topicTest.title}
      subtitle={az.pages.topicTest.subtitle}
      metaLabel={slug}
    />
  );
}
