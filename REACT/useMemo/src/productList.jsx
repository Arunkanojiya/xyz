import '../src/index.css'
import ProductCard from './ProductCard'
import useProductList from './hook/useProductList'

const ProductList = () => {

    const { product } = useProductList();

    return (
        <div className="list">{
            product.map((item, id) => {
                return <ProductCard key={id} id={id} title={item.title} image={item.image} price={item.price} />
            })
        }
        </div>
    )
}

export default ProductList