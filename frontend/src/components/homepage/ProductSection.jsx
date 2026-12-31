import ProductCard from "./ProductCard.jsx";
import { useProducts } from "../../context/ProductContext.jsx";

function ProductSection() {

    const { products, isLoading, error } = useProducts();

    if (isLoading) {
        return <p>Loading products...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="grid grid-cols-2 m-2 gap-2 md:grid-cols-3">

            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}

        </div>
    );
}

export default ProductSection;