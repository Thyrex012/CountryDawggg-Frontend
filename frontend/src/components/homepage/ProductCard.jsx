import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <Link
            to={`/products/${product.id}`}
            className="block"
            style={{ textDecoration: "none", color: "inherit" }}
        >
            <div className="flex flex-col items-center font-mono text-lg text-black shadow-2xl cursor-pointer hover:shadow-xl transition">
                
                <p className="m-0 pb-1">{product.name}</p>

                <img
                    className="will-change-auto"
                    src={product.src}
                    alt={product.name}
                />
            </div>
        </Link>
    );
}

export default ProductCard;