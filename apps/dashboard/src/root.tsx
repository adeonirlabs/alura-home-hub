import { useRoute } from '~/hooks/use-route'
import { DashboardPage } from '~/pages/dashboard'
import { ProfilePage } from '~/pages/profile'

export default function Root() {
  const { isProfilePage } = useRoute()

  if (isProfilePage) {
    return <ProfilePage />
  }

  return <DashboardPage />
}
