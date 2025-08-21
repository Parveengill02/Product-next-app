import React from 'react'
import "./globals.css";
import Link from 'next/link';
const Home = () => {

  return (
    <div>
      <h1>Welcome to the Shopping App</h1>
      <p>Explore our range of products.</p>
      <Link href="/products">
        <button className="bg-blue-500 text-white px-4 py-2 rounded">View Products</button>
      </Link>
    </div>
  )
}

export default Home