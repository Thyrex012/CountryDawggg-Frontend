import {Routes, Route} from "react-router-dom"
import HomePage from "./pages/HomePage.jsx";
import LoginAndSignup from "./pages/LoginAndSignup.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import ProductView from "./pages/ProductViewPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AccountPage from "./pages/AccountPage.jsx";
import CartPage from "./pages/CartPage.jsx";



function App() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/products/:id"element={<ProductView/>}/>
                <Route path="/loginandsignup" element={<LoginAndSignup/>}/>
                <Route path="/admin" element={<ProtectedRoute><AdminPage/></ProtectedRoute>}/>
                <Route path="/account" element={<ProtectedRoute><AccountPage/></ProtectedRoute>}/>
                <Route path="/Cart" element={<CartPage/>}/>
            </Routes>
        </div>
    )
}

export default App
