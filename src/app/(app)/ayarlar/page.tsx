import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

export default function AyarlarPage() {
  return (
    <ComingSoonCard
      title={az.pages.ayarlar.title}
      subtitle={az.pages.ayarlar.subtitle}
    />
  );
}
