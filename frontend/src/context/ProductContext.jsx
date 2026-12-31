import {createContext, useContext, useState, useEffect} from "react";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchProducts() {

            try {
                const response = await fetch("/api/products/active", {
                    method: "GET"
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                console.log("Fetched products:", data);
                console.log("Is array:", Array.isArray(data));

                setProducts(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        }

        fetchProducts();

    }, []);

    return (
        <ProductContext.Provider value={{
            products,
            isLoading,
            error
        }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    return useContext(ProductContext);
}
