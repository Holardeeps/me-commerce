"use client"

import { useEffect, useState } from 'react';

import { Card, CardContent, CardTitle } from "./ui/card"
import Image from 'next/image';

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

const Carousel = ({ products }: Props) => {

  const [current, setCurrent] = useState<number>(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length)
    }, 3000)

    return () => clearInterval(interval);
  }, [products.length]);

  const currentProduct = products[current];

  const price = currentProduct.price
  
  return (
    <Card className='relative overflow-hidden rounded-lg shadow-md border-gray-300'>
      {currentProduct.imgUrl && (
        <div className="relative h-80 w-full">
          <Image
            alt={currentProduct.title}
            src={currentProduct.imgUrl}
            layout='fill'
            objectFit='cover'
            className='transition-opacity duration-500 ease-in-out'
           />
        </div>
      )}
      <CardContent className='absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 *:text-black/60'>
        <CardTitle className='text-3xl font-bold mb-2'>{currentProduct.title}</CardTitle>
        {price && <p className='text-xl'>${price}</p>}
      </CardContent>
    </Card>
  )
}

export default Carousel
