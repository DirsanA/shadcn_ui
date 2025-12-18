import React from 'react'
import Link from 'next/link'
import {LogOut, Moon, Settings, User} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'      
const Navbar = () => {
  return (
    <nav className='flex justify-between items-center px-4'>
       {/*right  */}

       collapseButton

       {/* left */}
       <div className='flex items-center gap-4'>
        <Link href={"/"}>Dashbord</Link>
       
        <DropdownMenu>
      <DropdownMenuTrigger asChild>
       <Moon/>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="center">
        <DropdownMenuItem >
          Light
        </DropdownMenuItem>
        <DropdownMenuItem >
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem >
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
      


<DropdownMenu>
  <DropdownMenuTrigger>

  <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>

  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
        <User className="w-[1.2rem] h-[1.2rem] rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all" />
        <span>Profile</span>
    </DropdownMenuItem>
    <DropdownMenuItem>
        <Settings className="w-[1.2rem] h-[1.2rem] rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all" />
        <span> Settings</span>
    </DropdownMenuItem>
    <DropdownMenuItem>
        <LogOut className="w-[1.2rem] h-[1.2rem] rotate-0 dark:-rotate-90 scale-100 dark:scale-0 transition-all" />
        <span>Logout</span>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

       </div>
    </nav>
  )
}

export default Navbar
