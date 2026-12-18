import { PageHeader } from '@/components/layout/PageHeader';
import { ContinueCard } from '@/components/panel/ContinueCard';
import { NextStepCard } from '@/components/panel/NextStepCard';
import { PanelMetrics } from '@/components/panel/PanelMetrics';
import { WeakTopicsCard } from '@/components/panel/WeakTopicsCard';
import { WeeklyActivityCard } from '@/components/panel/WeeklyActivityCard';
import { az } from '@/i18n/az';

export default function PanelPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title={az.pages.panel.title}
        subtitle={az.pages.panel.subtitle}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <ContinueCard />
          <PanelMetrics />
          <WeakTopicsCard />
          <WeeklyActivityCard />
        </div>

        <aside className="lg:col-span-4">
          <NextStepCard />
        </aside>
      </div>
    </div>
  );
}
