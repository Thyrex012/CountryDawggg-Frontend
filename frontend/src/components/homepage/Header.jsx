import { useNavigate } from 'react-router-dom';
import countryDawgggLogo from '../../assets/countrydawggg-logo.PNG';
import { useEffect, useRef, useState } from 'react';
import { FaSearch,FaUser,FaShoppingCart,FaTimes } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

function Header() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const {user, loading } = useAuth();

    const navigate = useNavigate();
    const searchContainerRef = useRef(null);
    const inputRef = useRef(null);

    // Close search when clicking outside
    useEffect(() => {
        function handleClickOutside(e) {
            if (
                searchContainerRef.current &&
                !searchContainerRef.current.contains(e.target)
            ) {
                setIsSearchOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Focus the input when the search opens
    useEffect(() => {
        if (isSearchOpen) {
            inputRef.current?.focus();
        }
    }, [isSearchOpen]);

    // Submit a search
    function handleSearchSubmit(e) {
        e.preventDefault();

        const query = searchQuery.trim();

        if (!query) return;

        navigate(`/?search=${encodeURIComponent(query)}`);
        setIsSearchOpen(false);
    }

    return (
        <header className="sticky top-0 z-50 flex h-16 w-full items-center bg-red-600 px-3 text-white sm:h-20 sm:px-6">
            
            {/* Logo - click to return to homepage */}
            <button
                type="button"
                onClick={() => navigate('/')}
                className="[perspective:800px] w-28 shrink-0 cursor-pointer text-left sm:w-40 md:w-48 lg:w-56"
                aria-label="Go to homepage"
            >
                <img
                    className="relative z-10 block h-auto w-full animate-spin-y"
                    src={countryDawgggLogo}
                    alt="Country Dawggg logo"
                />
            </button>

            {/* Search, Account and Cart */}
            <div className="relative z-10 ml-auto flex shrink-0 items-center gap-3 sm:gap-6">

                {/* Search */}
                <div
                    ref={searchContainerRef}
                    className="relative flex h-11 w-8 shrink-0 items-center justify-end sm:w-24 md:w-32"
                >
                    {/* Animated search input */}
                    <input
                        ref={inputRef}
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                                setIsSearchOpen(false);
                            }
                        }}
                        className={`absolute right-0 top-1/2 h-10 w-48 -translate-y-1/2 origin-right rounded-full bg-white px-4 py-2 text-sm text-black outline-none transition-all duration-300 ease-in-out sm:w-56 md:w-64 ${
                            isSearchOpen
                                ? 'scale-x-100 opacity-100'
                                : 'pointer-events-none scale-x-0 opacity-0'
                        }`}
                        placeholder="Search..."
                        aria-label="Search products"
                        tabIndex={isSearchOpen ? 0 : -1}
                    />

                    {/* Search button */}
                    <button
                        type="button"
                        onClick={() => setIsSearchOpen(!isSearchOpen)}
                        className={`relative z-10 flex min-h-11 min-w-8 items-center justify-center gap-2 text-xl transition-opacity duration-300 hover:opacity-80 sm:text-sm sm:font-semibold sm:uppercase ${
                            isSearchOpen
                                ? 'pointer-events-none opacity-0'
                                : 'opacity-100'
                        }`}
                        aria-label="Search"
                        tabIndex={isSearchOpen ? -1 : 0}
                    >
                        <FaSearch className="shrink-0" />
                        <span className="hidden sm:inline">Search</span>
                    </button>

                    {/* Close search button */}
                    <button
                        type="button"
                        onClick={() => {
                            setSearchQuery('');
                            setIsSearchOpen(false);
                        }}
                        className={`absolute right-3 top-1/2 z-20 -translate-y-1/2 text-gray-600 transition-opacity duration-300 ${
                            isSearchOpen
                                ? 'opacity-100'
                                : 'pointer-events-none opacity-0'
                        }`}
                        aria-label="Close search"
                        tabIndex={isSearchOpen ? 0 : -1}
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Account */}
                <button
                    type="button"
                    onClick={() => navigate(user ? '/account' : '/loginandsignup')}
                    className="flex min-h-11 min-w-8 items-center justify-center gap-2 text-xl transition-opacity hover:opacity-80 sm:text-sm sm:font-semibold sm:uppercase"
                    aria-label={user ? `Account: ${user.firstName}` : 'Account'}
                >
                    <FaUser className="shrink-0" />

                    <span className="hidden sm:inline">
                        {loading ? 'Account' : user ? user.firstName : 'Account'}
                    </span>
                </button>

                {/* Cart */}
                <button
                    type="button"
                    onClick={() => navigate('/cart')}
                    className="flex min-h-11 min-w-8 items-center justify-center gap-2 text-xl transition-opacity hover:opacity-80 sm:text-sm sm:font-semibold sm:uppercase"
                    aria-label="Cart"
                >
                    <FaShoppingCart className="shrink-0" />
                    <span className="hidden sm:inline">Cart</span>
                </button>

            </div>
        </header>
    );
}

export default Header;