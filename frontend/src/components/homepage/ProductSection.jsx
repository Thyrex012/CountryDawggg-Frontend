import ProductCard from "./ProductCard.jsx";
import products from "../../data/products.js";

function ProductSection() {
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

export default ProductSection