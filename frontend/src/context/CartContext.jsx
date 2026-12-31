
import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {

    // Retrieve the existing cart when React starts
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart')

        return savedCart ? JSON.parse(savedCart) : []
    })

    // Save cart whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems))
    }, [cartItems])


    // Add product to cart
    function addToCart(product, size, quantity) {

        setCartItems(prevCart => {

            const existingItem = prevCart.find(item =>
                item.product.id === product.id &&
                item.size === size
            )

            if (existingItem) {
                return prevCart.map(item =>
                    item.product.id === product.id &&
                    item.size === size
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            }

            return [
                ...prevCart,
                {
                    id: `${product.id}-${size}`,
                    product,
                    size,
                    quantity
                }
            ]
        })
    }


    // Update quantity
    function updateQuantity(itemId, quantity) {

        setCartItems(prevCart =>
            prevCart.map(item =>
                item.id === itemId
                    ? { ...item, quantity }
                    : item
            )
        )
    }


    // Remove product
    function removeFromCart(itemId) {

        setCartItems(prevCart =>
            prevCart.filter(item => item.id !== itemId)
        )
    }


    // Clear cart
    function clearCart() {
        setCartItems([])
    }


    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            updateQuantity,
            removeFromCart,
            clearCart
        }}>
            {children}
        </CartContext.Provider>
    )
}


export function useCart() {
    return useContext(CartContext)
}
