import { Bell, CircleHelp, LogOut, Search, Settings, User as UserIcon } from 'lucide-react'
import { Sidebar } from './components/sidebar'
import { useSidebar } from './hooks/use-sidebar'
import { cn } from './lib/utils'

const userData = {
  name: 'adeonir',
  email: 'me@example.com',
  avatar: 'https://github.com/adeonir.png',
}

const userItems = [
  { title: 'Profile', icon: UserIcon },
  { title: 'Notifications', icon: Bell },
  { title: 'Log out', icon: LogOut, separator: true },
]

const footerItems = [
  { title: 'Settings', url: '#', icon: Settings },
  { title: 'Get Help', url: '#', icon: CircleHelp },
  { title: 'Search', url: '#', icon: Search },
]

export default function Root() {
  const { collapsed } = useSidebar()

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
