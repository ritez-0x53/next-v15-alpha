"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React from 'react'

// navbar component ...

function Navbar() {
  const router = usePathname()

  return (
    <nav className='flex justify-between items-center px-24 py-4 bg-blue-500' >
      <div>
        <h1 className='text-2xl' >Next-routing</h1>
      </div>

      <div>
        <ul className='flex gap-12 items-center' >
          <li>
            <Link className={router == "/" ? "active" : ""} href={`/`} >Home</Link>
          </li>
          <li>
            <Link className={router == "/about" ? "active" : ""} href={`/about`} >About</Link>
          </li>
          <li>
            <Link className={router == "/contact" ? "active" : ""} href={`/contact`} >Contact</Link>
          </li>
          <li>
            <Link className={router == "/todos" ? "active" : ""} href={`/todos`} >Todos</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar