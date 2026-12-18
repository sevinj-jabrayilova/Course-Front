import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export default async function TopicDetailPage({ params }: TopicPageProps) {
  const { slug } = await params;
  return (
    <ComingSoonCard
      title={az.pages.topicDetail.title}
      subtitle={az.pages.topicDetail.subtitle}
      metaLabel={slug}
    />
  );
}
