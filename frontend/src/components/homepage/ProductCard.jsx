import { Link } from "react-router-dom";
import testShirt from "../../assets/test_shirt.png";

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
                    src={testShirt}
                    alt={product.name}
                />

                <div className="bg-gray-500 w-full">
                    <p className="flex justify-center items-center">
                        ${product.price.toFixed(2)}
                    </p>
                </div>
            </div>
        </Link>
    );
}

export default ProductCard;