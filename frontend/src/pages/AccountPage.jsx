import { useNavigate } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaShoppingBag } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

function AccountPage() {
    const navigate = useNavigate();
    const {user, logout} = useAuth();

    async function handleLogout() {
        await logout();
        navigate('/loginandsignup');
    }

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-12">
            <div className="mx-auto max-w-3xl">

                {/* Page heading */}
                <h1 className="mb-8 text-3xl font-bold text-gray-900">
                    My Account
                </h1>

                {/* Profile section */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
                            <FaUser size={28} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                {user.firstName} {user.lastName}
                            </h2>

                            <p className="text-sm text-gray-500">
                                {user.email}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Account options */}
                <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">

                    <button
                        onClick={() => navigate('/')}
                        className="flex w-full items-center gap-4 border-b border-gray-100 p-5 text-left transition hover:bg-gray-50"
                    >
                        <FaShoppingBag className="text-red-600" />
                        <span className="font-medium text-gray-700">
                            Continue Shopping
                        </span>
                    </button>

                    <button
                        onClick={() => navigate('/cart')}
                        className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-gray-50"
                    >
                        <FaShoppingBag className="text-red-600" />
                        <span className="font-medium text-gray-700">
                            My Cart
                        </span>
                    </button>

                </div>

                {/* Logout button - placeholder for testing */}
                <button
                    onClick={handleLogout}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                    <FaSignOutAlt />
                    Log Out
                </button>

            </div>
        </div>
    );
}

export default AccountPage;
