import React from 'react'
import Link from 'next/link'
import {Moon} from 'lucide-react'
const Navbar = () => {
  return (
    <nav>
       {/*right  */}

       collapseButton

       {/* left */}
       <div>
        <Link href={"/"}>Dashbord</Link>
        <Moon />
       </div>
    </nav>
  )
}

export default Navbar
