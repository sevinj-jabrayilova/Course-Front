import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

interface InterviewSessionPageProps {
  params: Promise<{ id: string }>;
}

export default async function InterviewSessionPage({
  params,
}: InterviewSessionPageProps) {
  const { id } = await params;
  return (
    <ComingSoonCard
      title={az.pages.interviewSession.title}
      subtitle={az.pages.interviewSession.subtitle}
      metaLabel={id}
    />
  );
}
