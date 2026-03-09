import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async() => {
        try {
            setIsLoading(true);
            const userData = await AsyncStorage.getItem('globalUserData');
            if (userData) {
                const parsedData = JSON.parse(userData);
                setUser(parsedData);
            }
        } catch (error) {
            console.error('Error loading user data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateUser = async(userData) => {
        try {
            const updatedUser = {
                ...user,
                ...userData,
                updatedAt: new Date().toISOString()
            };

            setUser(updatedUser);
            await AsyncStorage.setItem('globalUserData', JSON.stringify(updatedUser));
            return { success: true, user: updatedUser };
        } catch (error) {
            console.error('Error updating user:', error);
            return { success: false, error };
        }
    };

    const login = async(userData, token) => {
        try {
            // Store token and user data
            await AsyncStorage.setItem('userToken', token);
            await AsyncStorage.setItem('globalUserData', JSON.stringify(userData));

            setUser(userData);
            return { success: true };
        } catch (error) {
            console.error('Error logging in:', error);
            return { success: false, error };
        }
    };

    const logoutUser = async() => {
        try {
            // Clear all user-related data
            await AsyncStorage.multiRemove(['userToken', 'globalUserData']);
            setUser(null);
            return { success: true };
        } catch (error) {
            console.error('Error logging out:', error);
            return { success: false, error };
        }
    };

    const clearUser = () => {
        setUser(null);
    };

    return ( <
        UserContext.Provider value = {
            {
                user,
                isLoading,
                isAuthenticated: !!user,
                updateUser,
                login,
                logoutUser,
                clearUser,
                loadUserData,
            }
        } >
        { children } <
        /UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};