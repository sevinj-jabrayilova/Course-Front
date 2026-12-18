import { ComingSoonCard } from '@/components/common/ComingSoonCard';
import { az } from '@/i18n/az';

interface TaskPageProps {
  params: Promise<{ taskId: string }>;
}

export default async function TaskDetailPage({ params }: TaskPageProps) {
  const { taskId } = await params;
  return (
    <ComingSoonCard
      title={az.pages.taskDetail.title}
      subtitle={az.pages.taskDetail.subtitle}
      metaLabel={taskId}
    />
  );
}
