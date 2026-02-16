import { requireRole } from '@/lib/auth/guards';
import { StudioEditorForm } from '@/components/studios/studio-editor-form';
import { getStudioById } from '@/lib/services/studios';

export default async function EditStudioPage({ params }: { params: { id: string } }) {
  await requireRole('studio_owner');
  const studio = await getStudioById(params.id);

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Edit studio</h1>
      <StudioEditorForm ownerId={studio.owner_id} studio={studio} />
    </section>
  );
}
