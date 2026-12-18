import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

export default function InterviewPage() {
  return (
    <ComingSoonCard
      title={az.pages.interview.title}
      subtitle={az.pages.interview.subtitle}
    />
  );
}
