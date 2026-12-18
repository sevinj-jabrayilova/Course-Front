import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

export default function MesqPage() {
  return (
    <ComingSoonCard
      title={az.pages.mesq.title}
      subtitle={az.pages.mesq.subtitle}
    />
  );
}
