import { authStore, getUserHash, toast } from '@home-hub/utils'
import {
  Bell,
  CircleHelp,
  LayoutPanelTop,
  Lock,
  LogOut,
  Search,
  Settings,
  User as UserIcon,
  WifiCog,
} from 'lucide-react'
import { navigateToUrl } from 'single-spa'
import { Footer } from '~/components/footer'
import { Header } from '~/components/header'
import { Navigation } from '~/components/navigation'
import { User } from '~/components/user'
import { useUser } from '~/hooks/use-auth'
import { useSidebar } from '~/hooks/use-sidebar'
import { cn } from '~/lib/utils'

function navigateTo(path = '') {
  const user = authStore.getState().user
  if (user) {
    navigateToUrl(`/dashboard/${getUserHash(user.id)}${path}`)
  }
}

const noop = () => {}

const navItems = [
  { title: 'General', icon: LayoutPanelTop, onClick: () => navigateTo() },
  { title: 'Devices', icon: WifiCog, onClick: () => navigateTo('/devices') },
  { title: 'Security', icon: Lock, onClick: noop },
]

const footerItems = [
  { title: 'Settings', icon: Settings, onClick: noop },
  { title: 'Get Help', icon: CircleHelp, onClick: noop },
  { title: 'Search', icon: Search, onClick: noop },
]

const userItems = [
  { title: 'Profile', icon: UserIcon, onClick: () => navigateTo('/profile') },
  { title: 'Notifications', icon: Bell, onClick: noop },
  {
    title: 'Log out',
    icon: LogOut,
    separator: true,
    onClick: () => {
      authStore.getState().logout()
      toast.success('See you soon!')
      navigateToUrl('/')
    },
  },
]

export default function Root() {
  const { collapsed, toggle } = useSidebar()
  const user = useUser()

  if (!user) {
    return null
  }

  const fullName = user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : null
  const displayName = fullName ?? user.username

  const userData = {
    name: displayName,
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
      <Header collapsed={collapsed} onToggle={toggle} />
      <Navigation collapsed={collapsed} items={navItems} />

      <div className="flex-1" />

      <div className="flex flex-col gap-2 p-4">
        <Footer collapsed={collapsed} items={footerItems} />
        <User collapsed={collapsed} items={userItems} user={userData} />
      </div>
    </div>
  )
}
