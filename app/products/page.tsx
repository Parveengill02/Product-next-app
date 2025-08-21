import React from 'react'
import Link from 'next/link';
import "../globals.css";
interface Product {
  id: number;
    name: string;
    description: string;
    price: number;
}

  export const products : Product[]=[
    {id:1, name:"Lipstick", "description":"A beautiful red lipstick", price: 19.99},
    {id:2, name:"Foundation", "description":"A smooth foundation for all skin types", price: 29.99},
    {id:3, name:"Mascara", "description":"A volumizing mascara for fuller lashes", price: 15.99},
    {id:4, name:"Eyeliner", "description":"A waterproof eyeliner for precise lines", price: 12.99},
    {id:5, name:"Blush", "description":"A rosy blush for a natural glow", price: 18.99}
  ]
const Products = () => {
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Welcome to the Shopping App</h1>
    <div className="grid grid-cols-3  gap-4">
  {products.map(product => (
    <div key={product.id} className="border p-4 rounded shadow">
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-600">{product.description}</p>
      <p className="text-lg font-bold">${product.price}</p>
        <Link href={`/products/${product.id}`}>
            <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2">View Details</button>
        </Link>
    </div>
  ))}
</div>

    </div>
  )
}

export default Products