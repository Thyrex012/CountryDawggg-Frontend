import { useState, useMemo, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import Snackbar from "@mui/material/Snackbar";
import { Plus, Trash2, Search, X } from "lucide-react";
import ImageUploadBox from "./ImageUploadBox.jsx";
import InputAdornment from "@mui/material/InputAdornment";

// --- Brand tokens, pulled from the sidebar red / white content layout ---
const BRAND_RED = "#E4262B";
const BRAND_RED_DARK = "#B01C20";
const BRAND_RED_SOFT = "#FBE9E9";

// --- Mirrors com.codewiththyrex.store.entity.Gender ---
const GENDER_OPTIONS = [
    { value: "MEN", code: "MEN", label: "Men" },
    { value: "WOMEN", code: "WMN", label: "Women" },
    { value: "KIDS", code: "KID", label: "Kids" },
    { value: "UNISEX", code: "UNI", label: "Unisex" },
];

// --- Mirrors com.codewiththyrex.store.entity.ClothingCategory ---
const CATEGORY_OPTIONS = [
    // Tops
    { value: "TSHIRT", code: "TSH", label: "T-Shirt" },
    { value: "SHIRT", code: "SHT", label: "Shirt" },
    { value: "TANK_TOP", code: "TNK", label: "Tank Top" },
    { value: "SWEATER", code: "SWT", label: "Sweater" },
    { value: "HOODIE", code: "HOD", label: "Hoodie" },

    // Bottoms
    { value: "JEANS", code: "JNS", label: "Jeans" },
    { value: "TROUSERS", code: "TRS", label: "Trousers" },
    { value: "SHORTS", code: "SHR", label: "Shorts" },
    { value: "SKIRT", code: "SKT", label: "Skirt" },

    // Outerwear
    { value: "JACKET", code: "JKT", label: "Jacket" },
    { value: "COAT", code: "COT", label: "Coat" },
    { value: "BLAZER", code: "BLZ", label: "Blazer" },
    { value: "VEST", code: "VST", label: "Vest" },

    // Dresses & Jumpsuits
    { value: "DRESS", code: "DRS", label: "Dress" },
];

function AddProduct({ dialogOpen, onClose, onCreated, onError }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [gender, setGender] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState({ S: "", M: "", L: "", XL: "" });
    const [imageFile, setImageFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);

    const stockPayload = Object.fromEntries(
        Object.entries(stock).map(([size, qty]) => [
            size,
            qty === "" ? 0 : Number(qty),
        ])
    );

    function resetForm() {
        setName("");
        setDescription("");
        setGender("");
        setCategory("");
        setPrice("");
        setStock({ S: "", M: "", L: "", XL: "" });
        setImageFile(null);
        setErrors({});
    }

    function handleClose() {
        if (submitting) return;
        resetForm();
        onClose(false);
    }

    function validate() {
        const next = {};

        if (!name.trim()) next.name = "Name is required";

        if (price === "" || price === null) {
            next.price = "Price is required";
        } else if (Number.isNaN(Number(price)) || Number(price) <= 0) {
            next.price = "Enter a valid price";
        }

        if (!gender) next.gender = "Gender is required";
        if (!category) next.category = "Category is required";
        if (!imageFile) next.image = "An image is required";

        setErrors(next);
        return Object.keys(next).length === 0;
    }

    async function handleSubmit() {
        if (submitting) return;

        if (!validate()) {
            onError?.("Please fill in the required fields");
            return;
        }

        setSubmitting(true);

        try {
            // Step 1: Create the product
            const res = await fetch("/api/products", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    description,
                    gender,
                    category,
                    price: Number(price),
                    stock: stockPayload,
                }),
            });

            if (!res.ok) {
                const body = await res.json().catch(() => null);
                throw new Error(
                    body?.message || `Request failed (${res.status})`
                );
            }

            const created = await res.json();

            // Step 2: Upload the product image
            const imageForm = new FormData();
            imageForm.append("file", imageFile);

            const imageRes = await fetch(
                `/api/products/${created.id}/image`,
                {
                    method: "POST",
                    credentials: "include",
                    body: imageForm,
                }
            );

            if (!imageRes.ok) {
                const body = await imageRes.json().catch(() => null);
                throw new Error(
                    body?.message || `Image upload failed (${imageRes.status})`
                );
            }

            // Step 3: Notify the parent component
            onCreated?.(await imageRes.json());

            resetForm();
            onClose(false);

        } catch (error) {
            onError?.(error.message || "Failed to create product");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Dialog open={dialogOpen} onClose={handleClose}>
            <DialogTitle>Fill in the product details</DialogTitle>

            <DialogContent>
                <div className="flex flex-col gap-3">

                    <TextField
                        label="Name"
                        variant="outlined"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                                setErrors((p) => ({
                                    ...p,
                                    name: undefined
                                }));
                            }
                        }}
                        error={!!errors.name}
                        helperText={errors.name}
                        required
                    />

                    <TextField
                        label="Description"
                        variant="outlined"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <div className="flex flex-row gap-3">

                        <TextField
                            select
                            label="Gender"
                            value={gender}
                            onChange={(e) => {
                                setGender(e.target.value);
                                if (errors.gender) {
                                    setErrors((p) => ({
                                        ...p,
                                        gender: undefined
                                    }));
                                }
                            }}
                            error={!!errors.gender}
                            helperText={errors.gender}
                            required
                            fullWidth
                        >
                            {GENDER_OPTIONS.map((g) => (
                                <MenuItem key={g.value} value={g.value}>
                                    {g.label}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="Category"
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value);
                                if (errors.category) {
                                    setErrors((p) => ({
                                        ...p,
                                        category: undefined
                                    }));
                                }
                            }}
                            error={!!errors.category}
                            helperText={errors.category}
                            required
                            fullWidth
                        >
                            {CATEGORY_OPTIONS.map((c) => (
                                <MenuItem key={c.value} value={c.value}>
                                    {c.label}
                                </MenuItem>
                            ))}
                        </TextField>

                    </div>

                    <h5>Insert an image</h5>

                    <ImageUploadBox onChange={setImageFile} />

                    {errors.image && (
                        <p className="text-red-600 text-sm">
                            {errors.image}
                        </p>
                    )}

                    <TextField
                        label="Price"
                        type="number"
                        variant="outlined"
                        slotProps={{
                            htmlInput: {
                                min: 10,
                                max: 40,
                                step: "0.01"
                            },
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        $
                                    </InputAdornment>
                                ),
                            },
                        }}
                        value={price}
                        onChange={(e) => {
                            setPrice(e.target.value);
                            if (errors.price) {
                                setErrors((p) => ({
                                    ...p,
                                    price: undefined
                                }));
                            }
                        }}
                        error={!!errors.price}
                        helperText={errors.price}
                        required
                    />

                    <p>Stock amount</p>

                    <div className="flex flex-row gap-3">
                        {["S", "M", "L", "XL"].map((size) => (
                            <TextField
                                key={size}
                                type="number"
                                label={size}
                                value={stock[size]}
                                onChange={(e) =>
                                    setStock((prev) => ({
                                        ...prev,
                                        [size]: e.target.value
                                    }))
                                }
                                slotProps={{
                                    htmlInput: { min: 0 }
                                }}
                            />
                        ))}
                    </div>

                    <Button
                        onClick={handleSubmit}
                        disabled={submitting}
                        sx={{ backgroundColor: BRAND_RED }}
                        variant="contained"
                    >
                        {submitting ? "Creating…" : "Create Product"}
                    </Button>

                </div>
            </DialogContent>
        </Dialog>
    );
}


// --------------------------------------------------
// Product Card
// --------------------------------------------------

function ProductCard({ product }) {

    // Stock is now an object:
    // { S: 5, M: 10, L: 8, XL: 3 }
    const stock = product.stock ?? {};

    // Calculate the total stock quantity
    const totalStock = Object.values(stock).reduce(
        (total, quantity) => total + Number(quantity),
        0
    );

    return (
        <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">

            {/* Product image */}
            <div className="w-full h-64 bg-gray-100 flex items-center justify-center">
                {product.imageUrl ? (
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-contain"
                    />
                ) : (
                    <p className="text-gray-400 text-sm">
                        No image available
                    </p>
                )}
            </div>

            {/* Product information */}
            <div className="mb-4">

                <h2 className="text-lg font-bold text-gray-900">
                    {product.name}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    {product.description}
                </p>

                <div className="flex justify-between items-center mt-3">

                    <span className="text-red-600 font-bold text-lg">
                        ${Number(product.price).toFixed(2)}
                    </span>

                    <span className="text-sm text-gray-500">
                        {product.category}
                    </span>

                </div>
            </div>

            <hr className="border-gray-200 mb-4" />

            {/* Stock information */}
            <div>

                <div className="flex justify-between items-center mb-3">

                    <h3 className="font-semibold text-gray-800">
                        Stock by size
                    </h3>

                    <span className="text-sm font-semibold text-gray-600">
                        Total: {totalStock}
                    </span>

                </div>

                <div className="grid grid-cols-4 gap-2">

                    {Object.entries(stock).map(([size, quantity]) => {

                        const qty = Number(quantity);

                        return (
                            <div
                                key={size}
                                className="bg-gray-50 rounded-lg p-3 text-center border border-gray-200"
                            >

                                <p className="text-sm font-bold text-gray-700">
                                    {size}
                                </p>

                                <p className={`text-lg font-bold ${
                                    qty === 0
                                        ? "text-red-600"
                                        : qty <= 5
                                            ? "text-orange-500"
                                            : "text-green-600"
                                }`}>
                                    {qty}
                                </p>

                                <p className="text-xs text-gray-400">
                                    {qty === 0
                                        ? "Sold out"
                                        : qty <= 5
                                            ? "Low stock"
                                            : "In stock"}
                                </p>

                            </div>
                        );
                    })}

                </div>

                {Object.keys(stock).length === 0 && (
                    <p className="text-sm text-gray-400">
                        No stock information available.
                    </p>
                )}

            </div>

        </div>
    );
}


// --------------------------------------------------
// Admin Products Page
// --------------------------------------------------

function AdminProductsPage() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [toast, setToast] = useState("");


    // Retrieve products and their stock from the backend
    async function retrieve_products() {

        try {

            setLoading(true);
            setError("");

            // Step 1: Retrieve all products
            const res = await fetch("/api/products", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Accept": "application/json"
                }
            });

            if (!res.ok) {
                throw new Error(
                    `Failed to retrieve products (${res.status})`
                );
            }

            const data = await res.json();


            // Step 2: Retrieve stock for every product
            const productsWithStock = await Promise.all(

                data.map(async (product) => {

                    const stockRes = await fetch(
                        `/api/products/${product.id}/stock`,
                        {
                            method: "GET",
                            credentials: "include",
                            headers: {
                                "Accept": "application/json"
                            }
                        }
                    );

                    if (!stockRes.ok) {
                        throw new Error(
                            `Failed to retrieve stock for ${product.name} (${stockRes.status})`
                        );
                    }

                    const stockData = await stockRes.json();

                    // Step 3: Combine product data with its stock
                    return {
                        ...product,
                        stock: stockData.stock
                    };

                })

            );


            // Step 4: Save products with stock into React state
            setProducts(productsWithStock);

        } catch (error) {

            setError(error.message || "Something went wrong");

        } finally {

            setLoading(false);

        }
    }


    // Retrieve products when the page first loads
    useEffect(() => {
        retrieve_products();
    }, []);


    return (
        <div className="min-h-screen bg-red-400 px-8 py-8 flex-1">

            {/* Page heading */}
            <div className="flex items-start justify-between gap-4 flex-wrap">

                <div>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome to the products page
                    </h1>

                    <p className="text-sm text-gray-700 mt-1">
                        Manage your store products here.
                    </p>

                </div>

                <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
                    onClick={() => setDialogOpen(true)}
                    sx={{
                        position: "fixed",
                        top: 32,
                        right: 32,
                        zIndex: 20,
                        backgroundColor: BRAND_RED,
                        textTransform: "none",
                        fontWeight: 600,
                        "&:hover": {
                            backgroundColor: BRAND_RED_DARK
                        }
                    }}
                >
                    Add product
                </Button>

            </div>

            <hr className="my-6 border-gray-300" />


            {/* Product list */}
            {loading ? (

                <p className="text-gray-900">
                    Loading products...
                </p>

            ) : error ? (

                <div className="bg-white rounded-lg p-5">

                    <p className="text-red-600">
                        {error}
                    </p>

                    <Button
                        onClick={retrieve_products}
                        variant="contained"
                        sx={{ mt: 2 }}
                    >
                        Try again
                    </Button>

                </div>

            ) : products.length === 0 ? (

                <div className="bg-white rounded-xl p-8 text-center">

                    <h2 className="text-xl font-semibold text-gray-800">
                        No products found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Start by adding your first product.
                    </p>

                </div>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            )}


            {/* Add product dialog */}
            <AddProduct
                dialogOpen={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onCreated={(created) => {
                    setToast(`${created.name} created`);
                    retrieve_products();
                }}
                onError={(msg) => setToast(msg)}
            />


            {/* Notification */}
            <Snackbar
                open={!!toast}
                message={toast}
                autoHideDuration={4000}
                onClose={() => setToast("")}
            />

        </div>
    );
}


export default AdminProductsPage;
