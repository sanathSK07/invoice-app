import * as LocalAuthentication from 'expo-local-authentication';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';

type AuthContextType = {
    isAuthenticated: boolean;
    authenticate: () => Promise<void>;
    logout: () => Promise<void>;
    isLoading: boolean;
};

const AuthContext = createContext<AuthContextType>({
    isAuthenticated: false,
    authenticate: async () => { },
    logout: async () => { },
    isLoading: true,
});

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        // In a real app, check for a valid token in SecureStore
        // For now, we just start unauthenticated
        setIsLoading(false);
    };

    const authenticate = async () => {
        try {
            const hasHardware = await LocalAuthentication.hasHardwareAsync();
            const isEnrolled = await LocalAuthentication.isEnrolledAsync();

            if (hasHardware && isEnrolled) {
                const result = await LocalAuthentication.authenticateAsync({
                    promptMessage: 'Authenticate to access SK Technology Invoices',
                    fallbackLabel: 'Use Passcode',
                });

                if (result.success) {
                    setIsAuthenticated(true);
                } else {
                    Alert.alert('Authentication Failed', 'Please try again.');
                }
            } else {
                // Fallback for devices without biometrics or simulator
                setIsAuthenticated(true);
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'An error occurred during authentication.');
        }
    };

    const logout = async () => {
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, authenticate, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}
