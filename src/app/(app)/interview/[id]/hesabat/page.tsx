import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

interface InterviewReportPageProps {
  params: Promise<{ id: string }>;
}

export default async function InterviewReportPage({
  params,
}: InterviewReportPageProps) {
  const { id } = await params;
  return (
    <ComingSoonCard
      title={az.pages.interviewReport.title}
      subtitle={az.pages.interviewReport.subtitle}
      metaLabel={id}
    />
  );
}
