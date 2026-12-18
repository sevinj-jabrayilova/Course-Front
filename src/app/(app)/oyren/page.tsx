import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

export default function OyrenPage() {
  return (
    <ComingSoonCard
      title={az.pages.oyren.title}
      subtitle={az.pages.oyren.subtitle}
    />
  );
}
