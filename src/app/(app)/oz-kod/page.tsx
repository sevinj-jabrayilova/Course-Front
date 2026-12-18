import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

export default function OzKodPage() {
  return (
    <ComingSoonCard
      title={az.pages.ozKod.title}
      subtitle={az.pages.ozKod.subtitle}
    />
  );
}
