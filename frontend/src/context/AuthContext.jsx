
import { createContext, useContext, useEffect, useState } from 'react';

// Create the context
const AuthContext = createContext(null);

// Create the provider
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch the currently logged-in user
    async function fetchUser() {
        try {
            const response = await fetch('/api/auth/me', {
                method: 'GET',
                credentials: 'include',
            });

            if (!response.ok) {
                setUser(null);
                return;
            }

            const data = await response.json();
            setUser(data);

        } catch (error) {
            console.error('Failed to fetch user:', error);
            setUser(null);

        } finally {
            setLoading(false);
        }
    }

    // Check authentication when the application first loads
    useEffect(() => {
        fetchUser();
    }, []);

    // Update user after successful login
    async function login(email, password) {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            throw new Error('Invalid email or password');
        }

        const userData = await response.json();

        // Update global user state
        setUser(userData);

        return userData;
    }

    // Updates the user after logging out
    async function logout() {
        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to logout');
            }

            setUser(null);

        } catch (error) {
            console.error('Logout failed:', error);
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                fetchUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook to access authentication context
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
