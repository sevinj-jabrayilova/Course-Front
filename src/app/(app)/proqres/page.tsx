import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

export default function ProqresPage() {
  return (
    <ComingSoonCard
      title={az.pages.proqres.title}
      subtitle={az.pages.proqres.subtitle}
    />
  );
}
