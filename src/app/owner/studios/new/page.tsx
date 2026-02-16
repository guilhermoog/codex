import { requireRole } from '@/lib/auth/guards';
import { StudioEditorForm } from '@/components/studios/studio-editor-form';

export default async function CreateStudioPage() {
  const user = await requireRole('studio_owner');

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Create studio</h1>
      <StudioEditorForm ownerId={user.id} />
    </section>
  );
}
