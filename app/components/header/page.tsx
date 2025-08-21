import React from 'react'
import Link from 'next/link'

const Header = () => {
  return (
    <header className="border-b-2 border-gray-200  p-4 flex justify-between items-center">
      <div>
        <img src="/logo.png" alt="Logo"  />
        </div>
      <nav>
        <ul className="flex space-x-4">
          <li><Link href="/" className="hover:text-blue-500">Home</Link></li>
          <li><Link href="/products" className="hover:text-blue-500">Products</Link></li>
        </ul>
        </nav>
    </header>
  )
}

export default Header