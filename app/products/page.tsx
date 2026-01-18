import ProductList from "@/components/ProductList"
import { products } from "@/constants"
import { stripe } from "@/lib/stripe"

const page = async () => {

  const productss = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5,
  })

  console.log(productss)


  
  return (
    <div className="pb-8">
      <h1 className="text-3xl font-bold leading-none tracking-tight text-foreground text-center mb-8"> All Products</h1>
      <ProductList products={products} />
    </div>
  )
}

export default page
