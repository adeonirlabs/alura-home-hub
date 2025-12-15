import { authStore, getUserHash } from '@home-hub/utils'
import { Bell, CircleHelp, LogOut, Search, Settings, User as UserIcon } from 'lucide-react'
import { navigateToUrl } from 'single-spa'
import { Sidebar } from './components/sidebar'
import { useUser } from './hooks/use-auth'
import { useSidebar } from './hooks/use-sidebar'
import { cn } from './lib/utils'

const userItems = [
  {
    title: 'Profile',
    icon: UserIcon,
    onClick: () => {
      const user = authStore.getState().user
      if (user) {
        navigateToUrl(`/dashboard/${getUserHash(user.id)}/profile`)
      }
    },
  },
  { title: 'Notifications', icon: Bell },
  {
    title: 'Log out',
    icon: LogOut,
    separator: true,
    onClick: () => {
      authStore.getState().logout()
      navigateToUrl('/')
    },
  },
]

const footerItems = [
  { title: 'Settings', url: '#', icon: Settings },
  { title: 'Get Help', url: '#', icon: CircleHelp },
  { title: 'Search', url: '#', icon: Search },
]

export default function Root() {
  const { collapsed } = useSidebar()
  const user = useUser()

  if (!user) {
    return null
  }

  const userData = {
    name: user.username,
    email: user.email,
    avatar: user.avatar,
  }

  return (
    <div
      className={cn(
        'flex h-screen flex-col bg-zinc-100 text-zinc-900 transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-64',
      )}
    >
      <Sidebar user={userData} userItems={userItems} footerItems={footerItems} />
    </div>
  )
}
