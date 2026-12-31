
import { useMemo } from 'react'

function CartPage({
    cartItems = [],
    onUpdateQuantity,
    onRemoveItem,
    onCheckout
}) {

    const subtotal = useMemo(() => {
        return cartItems.reduce((total, item) => {
            return total + item.product.price * item.quantity
        }, 0)
    }, [cartItems])

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )

    const formatPrice = (price) => {
        return `$${Number(price).toFixed(2)}`
    }

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">

                <h1 className="text-4xl md:text-5xl font-black uppercase">
                    Your Cart Is Empty
                </h1>

                <p className="text-gray-500 mt-4">
                    Looks like you haven't added anything yet.
                </p>

                <a
                    href="/shop"
                    className="mt-8 bg-[#E4262B] text-white px-10 py-4
                    font-bold uppercase tracking-wider hover:bg-black
                    transition-colors"
                >
                    Continue Shopping
                </a>

            </div>
        )
    }

    return (
        <div className="min-h-screen bg-white px-5 md:px-12 lg:px-20 py-12">

            {/* Page Heading */}
            <div className="mb-12">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
                    Shopping Cart
                </h1>

                <p className="text-gray-500 mt-3">
                    You have {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                {/* Cart Items */}
                <div className="lg:col-span-2">

                    <div className="border-b border-gray-200 pb-4 mb-6
                    hidden md:grid grid-cols-12 text-xs font-bold
                    uppercase tracking-widest text-gray-500">

                        <div className="col-span-6">Product</div>
                        <div className="col-span-2 text-center">Price</div>
                        <div className="col-span-2 text-center">Quantity</div>
                        <div className="col-span-2 text-right">Total</div>

                    </div>

                    <div className="space-y-8">

                        {cartItems.map((item) => (

                            <div
                                key={item.id}
                                className="grid grid-cols-1 md:grid-cols-12 gap-5
                                border-b border-gray-200 pb-8"
                            >

                                {/* Product Information */}
                                <div className="md:col-span-6 flex gap-5">

                                    <img
                                        src={item.product.imageUrl}
                                        alt={item.product.name}
                                        className="w-28 h-36 md:w-32 md:h-40
                                        object-cover bg-gray-100"
                                    />

                                    <div className="flex flex-col justify-between">

                                        <div>
                                            <h3 className="font-black uppercase text-sm md:text-base">
                                                {item.product.name}
                                            </h3>

                                            <p className="text-gray-500 text-sm mt-2">
                                                Size: {item.size}
                                            </p>

                                            <p className="text-gray-500 text-sm mt-1 md:hidden">
                                                {formatPrice(item.product.price)}
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => onRemoveItem(item.id)}
                                            className="text-xs font-bold uppercase text-gray-400
                                            hover:text-[#E4262B] text-left transition-colors"
                                        >
                                            Remove
                                        </button>

                                    </div>

                                </div>

                                {/* Price */}
                                <div className="hidden md:flex md:col-span-2
                                items-center justify-center text-sm font-semibold">

                                    {formatPrice(item.product.price)}

                                </div>

                                {/* Quantity */}
                                <div className="md:col-span-2 flex items-center
                                md:justify-center">

                                    <div className="flex items-center border border-gray-300">

                                        <button
                                            onClick={() => onUpdateQuantity(
                                                item.id,
                                                Math.max(1, item.quantity - 1)
                                            )}
                                            disabled={item.quantity <= 1}
                                            className="px-3 py-2 hover:bg-gray-100
                                            disabled:opacity-30"
                                        >
                                            −
                                        </button>

                                        <span className="px-3 text-sm font-bold">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() => onUpdateQuantity(
                                                item.id,
                                                item.quantity + 1
                                            )}
                                            className="px-3 py-2 hover:bg-gray-100"
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                                {/* Item Total */}
                                <div className="md:col-span-2 flex items-center
                                md:justify-end font-bold text-sm">

                                    <span className="md:hidden text-gray-500 mr-2">
                                        Total:
                                    </span>

                                    {formatPrice(
                                        item.product.price * item.quantity
                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">

                    <div className="bg-gray-50 p-6 md:p-8">

                        <h2 className="text-xl font-black uppercase mb-8">
                            Order Summary
                        </h2>

                        <div className="flex justify-between text-sm mb-5">
                            <span className="text-gray-500">
                                Subtotal ({totalItems} items)
                            </span>

                            <span className="font-bold">
                                {formatPrice(subtotal)}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm mb-6">
                            <span className="text-gray-500">
                                Shipping
                            </span>

                            <span className="font-semibold">
                                Calculated at checkout
                            </span>
                        </div>

                        <div className="border-t border-gray-300 pt-6
                        flex justify-between items-center">

                            <span className="font-black uppercase">
                                Subtotal
                            </span>

                            <span className="text-xl font-black">
                                {formatPrice(subtotal)}
                            </span>

                        </div>

                        <button
                            onClick={onCheckout}
                            className="w-full bg-[#E4262B] text-white
                            font-black uppercase tracking-widest py-5 mt-8
                            hover:bg-black transition-colors"
                        >
                            Proceed to Checkout
                        </button>

                        <a
                            href="/shop"
                            className="block text-center text-xs font-bold
                            uppercase tracking-widest mt-6 text-gray-500
                            hover:text-[#E4262B]"
                        >
                            Continue Shopping
                        </a>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default CartPage
