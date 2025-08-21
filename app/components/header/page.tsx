import React from 'react'
import Link from 'next/link'
const Header = () => {
  return (
    <header className="bg-blue-500 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Shopping App</h1>
      <nav>
        <ul className="flex space-x-4">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li><Link href="/products" className="hover:underline">Products</Link></li>
        </ul>
        </nav>
    </header>
  )
}

export default Header