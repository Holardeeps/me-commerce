import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import Image from "next/image"
import { Button } from "./ui/button"

type product = {
  id: string
  title: string
  description: string
  imgUrl: string
  price: string
}

interface Props {
    product: product
}

const ProductCard = ({ product }: Props) => {
  return (
    <Link href={`/products/${product.id}`} className="block h-full">
        <Card className="group hover:shadow-2xl transition duration-300 py-0 h-full flex flex-col border-gray-300 gap-0">
            {product.imgUrl && (
                <div className="relative h-80 w-full">
                    <Image
                    alt={product.title}
                    src={product.imgUrl}
                    layout='fill'
                    objectFit='cover'
                    className='group-hover:opacity-90 transition-opacity duration-300 rounded-t-lg'
                    />
                </div>
            )}
            <CardHeader className="p-4">
                <CardTitle className="text-xl font-bold text-gray-800">
                    {product.title} 
                </CardTitle>
            </CardHeader>

            <CardContent className="p-4 grow flex flex-col justify-between">
                {product.description && (
            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
          )}
                {product.price && (
                    <p className="text-lg font-semibold text-gray-900">
                        ${product.price}
                    </p>
                )}
                <Button className="mt-4 bg-black text-white">
                    View Details
                </Button>
            </CardContent>
        </Card>
    </Link>
  )
}

export default ProductCard
