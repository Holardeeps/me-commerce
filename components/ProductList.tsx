"use client"

import { useState } from 'react';

import ProductCard from "./ProductCard"

type product = {
  id: string
  title: string
  description: string
  imgUrl: string
  price: string
}

interface Props {
  products: product[]
}

const ProductList = ({ products }: Props) => {

    const [searchTerm, setSetsearchTerm] = useState<string>("");

    const filteredProducts = products.filter((product) => {
        const term = searchTerm.toLocaleLowerCase();
        const nameMatch = product.title.toLocaleLowerCase().includes(term)
        const descrptMatch = product.description.toLocaleLowerCase().includes(term)

        return nameMatch || descrptMatch
    })
    
  return (
    <div className="">
        <div className="mb-6 flex justify-center">
            <input type="text" value={searchTerm} placeholder="Searchh products..." className="w-full max-w-md rounded border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setSetsearchTerm(e.target.value)} />
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {
                filteredProducts.map((product) => {
                    return <li className="" key={product.id}>
                        <ProductCard product={product} />
                    </li>
                })
            }
        </ul>
    </div>
  )
}

export default ProductList
