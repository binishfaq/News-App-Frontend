import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
    const [bookmarks, setBookmarks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadBookmarks();
    }, []);

    const loadBookmarks = async () => {
        try {
            setIsLoading(true);
            const savedBookmarks = await AsyncStorage.getItem('userBookmarks');
            if (savedBookmarks) {
                setBookmarks(JSON.parse(savedBookmarks));
            }
        } catch (error) {
            console.error('Error loading bookmarks:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleBookmark = async (article) => {
        try {
            const isBookmarked = bookmarks.some(item => item.id === article.id);
            let updatedBookmarks;

            if (isBookmarked) {
                // Remove from bookmarks
                updatedBookmarks = bookmarks.filter(item => item.id !== article.id);
            } else {
                // Add to bookmarks
                updatedBookmarks = [...bookmarks, {
                    ...article,
                    bookmarkedAt: new Date().toISOString()
                }];
            }

            setBookmarks(updatedBookmarks);
            await AsyncStorage.setItem('userBookmarks', JSON.stringify(updatedBookmarks));

            return {
                success: true,
                isBookmarked: !isBookmarked,
                bookmarks: updatedBookmarks
            };
        } catch (error) {
            console.error('Error toggling bookmark:', error);
            return { success: false, error };
        }
    };

    const removeBookmark = async (articleId) => {
        try {
            const updatedBookmarks = bookmarks.filter(item => item.id !== articleId);
            setBookmarks(updatedBookmarks);
            await AsyncStorage.setItem('userBookmarks', JSON.stringify(updatedBookmarks));
            return { success: true, bookmarks: updatedBookmarks };
        } catch (error) {
            console.error('Error removing bookmark:', error);
            return { success: false, error };
        }
    };

    const clearBookmarks = async () => {
        try {
            setBookmarks([]);
            await AsyncStorage.removeItem('userBookmarks');
            return { success: true };
        } catch (error) {
            console.error('Error clearing bookmarks:', error);
            return { success: false, error };
        }
    };

    const isArticleBookmarked = (articleId) => {
        return bookmarks.some(item => item.id === articleId);
    };

    const getBookmarkCount = () => {
        return bookmarks.length;
    };

    return (
        <BookmarkContext.Provider
            value={{
                bookmarks,
                isLoading,
                toggleBookmark,
                removeBookmark,
                clearBookmarks,
                isArticleBookmarked,
                getBookmarkCount,
                loadBookmarks,
            }}
        >
            {children}
        </BookmarkContext.Provider>
    );
};

export const useBookmark = () => {
    const context = useContext(BookmarkContext);
    if (!context) {
        throw new Error('useBookmark must be used within a BookmarkProvider');
    }
    return context;
};