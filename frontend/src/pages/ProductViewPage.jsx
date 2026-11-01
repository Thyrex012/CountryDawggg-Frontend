import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products.js";
import Header from "../components/homepage/Header.jsx";
import FooterSection from "../components/homepage/FooterSection.jsx";


function ProductView() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);

    const product = products.find(
        (product) => product.id === Number(id)
    );

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center px-6">
                <h1 className="text-3xl font-bold">Product not found</h1>
                <button
                    onClick={() => navigate(-1)}
                    className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
                >
                    Go Back
                </button>
            </div>
        );
    }

    const handleAddToCart = () => {
        const total = product.price * quantity;

        const message = `
    Hello Countrydawggg! I'd like to place an order.

    Product: ${product.name}
    Price: $${product.price}
    Size: ${selectedSize}
    Quantity: ${quantity}

    Total: $${total}

    Thank you!
        `.trim();

        const telegramURL =
            `https://t.me/L3VI04?text=${encodeURIComponent(message)}`;

        window.open(telegramURL, "_blank");
    };

    return (
        <main className="bg-white min-h-screen">
            <Header/>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-6 md:pb-10">
                {/* Product layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
                    {/* Left: Product image */}
                    <div className="w-full">
                        <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-[4/5] flex items-center justify-center">
                            <img
                                src={product.src}
                                alt={product.name}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>

                    {/* Right: Product information */}
                    <div className="flex flex-col py-2 md:py-6">

                        <p className="text-sm uppercase tracking-[0.25em] text-gray-500 mb-3">
                            Countrydawggg Collection
                        </p>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">
                            {product.name}
                        </h1>

                        <p className="text-2xl font-semibold mt-5 text-gray-900">
                            ${Number(product.price).toFixed(2)}
                        </p>

                        <div className="h-px bg-gray-200 my-7" />

                        {/* Description */}
                        <div>
                            <h2 className="text-sm font-semibold uppercase tracking-wider mb-3">
                                Product Description
                            </h2>

                            <p className="whitespace-pre-line leading-7">
                                {product.description}
                            </p>
                        </div>

                        {/* Size selection */}
                        <div className="mt-8">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold uppercase tracking-wider">
                                    Select Size
                                </h2>

                                <span className="text-sm text-gray-500">
                                    {selectedSize
                                        ? `Selected: ${selectedSize}`
                                        : "Choose your size"}
                                </span>
                            </div>

                            <div className="grid grid-cols-4 gap-3">
                                {["S", "M", "L", "XL"].map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        aria-pressed={selectedSize === size}
                                        className={`py-4 rounded-lg border font-semibold transition duration-200 ${
                                            selectedSize === size
                                                ? "bg-black text-white border-black"
                                                : "bg-white text-gray-800 border-gray-300 hover:border-black"
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity selector */}
                        <div className="mt-8 mb-4">
                            <h2 className="text-sm font-semibold uppercase tracking-wider mb-4">
                                Quantity
                            </h2>

                            <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                                <button
                                    onClick={() =>
                                        setQuantity((q) => Math.max(1, q - 1))
                                    }
                                    disabled={quantity <= 1}
                                    aria-label="Decrease quantity"
                                    className="px-4 py-3 text-lg hover:bg-gray-100 disabled:opacity-40"
                                >
                                    −
                                </button>

                                <span className="px-5 py-3 min-w-14 text-center">
                                    {quantity}
                                </span>

                                <button
                                    onClick={() =>
                                        setQuantity((q) => q + 1)
                                    }
                                    aria-label="Increase quantity"
                                    className="px-4 py-3 text-lg hover:bg-gray-100"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Add to cart */}
                        <button
                            onClick={handleAddToCart}
                            className="mt-8 w-full bg-red-600 text-white font-semibold py-4 px-6 rounded-lg hover:bg-red-700 active:scale-[0.99] transition duration-200"
                        >
                            Add to Cart — ${(Number(product.price) * quantity).toFixed(2)}
                        </button>

                        <p className="mt-4 text-center text-sm text-gray-500">
                            Proud Cambodian brand. Made to stand out.
                        </p>

                    </div>
                </div>
            </div>
            
            {/* Footer */}
            <FooterSection />
        </main>
    );
}

export default ProductView;