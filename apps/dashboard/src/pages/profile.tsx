import { PageWrapper } from '~/components/page-wrapper'
import { ProfileForm } from '~/components/profile-form'

export function ProfilePage() {
  return (
    <PageWrapper>
      <div className="mb-6">
        <h1 className="font-bold text-2xl text-zinc-900">Edit Profile</h1>
        <p className="mt-2 text-zinc-500">Update your personal information</p>
      </div>
      <ProfileForm />
    </PageWrapper>
  )
}
