import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <Link
            to={`/products/${product.id}`}
            className="block no-underline !no-underline text-inherit"
        >
            <div className="flex flex-col items-center font-mono text-black text-center shadow-2xl cursor-pointer hover:shadow-xl transition rounded-lg overflow-hidden">

                <div className="w-full aspect-square bg-gray-100 flex items-center justify-center">
                    <img
                        className="w-full h-full object-contain"
                        src={product.imageUrl}
                        alt={product.name}
                        loading="lazy"
                    />
                </div>

                <div className="w-full bg-red-600 text-white">
                    <div className="w-full p-3 text-center">
                        <p className="m-0 text-base font-semibold">
                            {product.name}
                        </p>

                        <p className="m-0 mt-1 text-sm">
                            ${Number(product.price).toFixed(2)}
                        </p>
                    </div>
                </div>


            </div>
        </Link>
    );
}

export default ProductCard;