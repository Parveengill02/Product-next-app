import React from 'react'
import Link from 'next/link';
import { products } from '../page';
interface Params{
    params: {
    id: number;
    }
}


const Product = ({params}:Params) => {
    const { id } = params;
    const product=products.find((product) => product.id=== Number(id));
    if (!product) return <div>Product not found
        <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2">
            <Link href="/products">Back to Products</Link></button>
    </div>;
  return (
    <div>
        <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
        <p className="text-gray-600">{product.description}</p>  
        <p className="text-lg font-bold">${product.price}</p>

    </div>
  )
}

export default Product