import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    StatusBar,
    Alert,
    Platform,
    Dimensions,
    Animated,
    Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useBookmark } from '../context/BookmarkContext';

const { width } = Dimensions.get('window');

export default function BookmarksScreen({ navigation }) {
    const { bookmarks, removeBookmark, clearBookmarks, isLoading } = useBookmark();

    // Animation refs
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;
    const scaleAnim = useRef(new Animated.Value(0.95)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Main entrance animation
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.spring(slideAnim, { toValue: 0, friction: 8, tension: 60, useNativeDriver: true }),
            Animated.spring(scaleAnim, { toValue: 1, friction: 8, tension: 80, useNativeDriver: true }),
        ]).start();

        // Pulse for count badge
        if (bookmarks.length > 0) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, { toValue: 1.03, duration: 1500, useNativeDriver: true }),
                    Animated.timing(pulseAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
                ])
            ).start();
        }
    }, [bookmarks.length]);

    const handleRemoveBookmark = async (articleId) => {
        Alert.alert(
            'Remove Bookmark',
            'Are you sure you want to remove this article?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: async () => {
                        const result = await removeBookmark(articleId);
                        if (result.success) {
                            Alert.alert('Success', 'Bookmark removed');
                        }
                    },
                },
            ]
        );
    };

    const handleClearAll = () => {
        if (bookmarks.length === 0) return;

        Alert.alert(
            'Clear All Bookmarks',
            'This will permanently remove all saved articles.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear All',
                    style: 'destructive',
                    onPress: async () => {
                        const result = await clearBookmarks();
                        if (result.success) {
                            Alert.alert('Cleared', 'All bookmarks removed');
                        }
                    },
                },
            ]
        );
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="light-content" />
                <View style={styles.loadingContainer}>
                    <Ionicons name="hourglass-outline" size={40} color="#3B82F6" />
                    <Text style={styles.loadingText}>Loading bookmarks...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Premium Enhanced Header */}
            <Animated.View style={[styles.headerWrapper, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
                <LinearGradient
                    colors={['#1e3a8a', '#2563eb', '#3b82f6']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.header}
                >
                    {/* Main Title Section */}
                    <Animated.View style={[styles.titleSection, { transform: [{ scale: scaleAnim }] }]}>
                        <Text style={styles.mainTitle}>My Bookmarks</Text>

                        {/* Premium Count Badge */}
                        <Animated.View style={[styles.countBadge, { transform: [{ scale: pulseAnim }] }]}>
                            <LinearGradient
                                colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
                                style={styles.countBadgeGradient}
                            >
                                <Ionicons name="bookmark" size={18} color="#fff" />
                                <Text style={styles.countText}>
                                    {bookmarks.length} {bookmarks.length === 1 ? 'Saved Article' : 'Saved Articles'}
                                </Text>
                            </LinearGradient>
                        </Animated.View>
                    </Animated.View>
                </LinearGradient>
            </Animated.View>

            {/* Bookmarks List */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={
                    bookmarks.length === 0
                        ? styles.emptyContent
                        : styles.bookmarksListStyle
                }
            >
                {bookmarks.length === 0 ? (
                    <View style={styles.emptyState}>
                        <View style={styles.emptyIconCircle}>
                            <Ionicons name="bookmark-outline" size={50} color="#3B82F6" />
                        </View>
                        <Text style={styles.emptyTitle}>No bookmarks yet</Text>
                        <Text style={styles.emptySubtitle}>
                            Save articles to read them later
                        </Text>
                        <TouchableOpacity
                            style={styles.exploreBtn}
                            onPress={() => navigation.navigate('HomeTab')}
                        >
                            <LinearGradient
                                colors={['#2563eb', '#3B82F6']}
                                style={styles.exploreBtnGradient}
                            >
                                <Text style={styles.exploreBtnText}>Explore News</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <>
                        {bookmarks.map((article) => (
                            <TouchableOpacity
                                key={article.id}
                                activeOpacity={0.9}
                                onPress={() => navigation.navigate('ArticleDetail', { article })}
                                style={styles.cardWrapper}
                            >
                                <View style={styles.card}>
                                    <View style={styles.imageContainer}>
                                        <Image
                                            source={{
                                                uri:
                                                    article.image ||
                                                    'https://images.unsplash.com/photo-1495020688397-0e891078caea?w=800',
                                            }}
                                            style={styles.cardImage}
                                        />
                                        <LinearGradient
                                            colors={['transparent', 'rgba(0,0,0,0.7)']}
                                            style={styles.imageOverlay}
                                        />
                                        <View style={styles.categoryBadge}>
                                            <Text style={styles.categoryText}>
                                                {(article.category || 'General')
                                                    .charAt(0)
                                                    .toUpperCase() + (article.category || 'General').slice(1)}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={styles.cardContent}>
                                        <View style={styles.cardHeader}>
                                            <Text style={styles.cardTitle} numberOfLines={2}>
                                                {article.title}
                                            </Text>
                                            <TouchableOpacity
                                                onPress={(e) => {
                                                    e.stopPropagation();
                                                    handleRemoveBookmark(article.id);
                                                }}
                                            >
                                                <Ionicons name="close-circle" size={24} color="#EF4444" />
                                            </TouchableOpacity>
                                        </View>
                                        <Text style={styles.cardExcerpt} numberOfLines={2}>
                                            {article.excerpt || 'Tap to read full article'}
                                        </Text>
                                        <View style={styles.cardFooter}>
                                            <View style={styles.footerItem}>
                                                <Ionicons name="calendar-outline" size={14} color="#64748b" />
                                                <Text style={styles.footerText}>
                                                    {new Date(article.bookmarkedAt).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                    })}
                                                </Text>
                                            </View>
                                            <View style={styles.footerItem}>
                                                <Ionicons name="time-outline" size={14} color="#64748b" />
                                                <Text style={styles.footerText}>
                                                    {article.readTime || '4 min'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                        <View style={styles.footerSpacer} />
                    </>
                )}
            </ScrollView>

            {/* Floating Clear Button */}
            {bookmarks.length > 0 && (
                <Animated.View style={styles.clearButtonContainer}>
                    <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
                        <LinearGradient
                            colors={['#DC2626', '#EF4444']}
                            style={styles.clearButtonGradient}
                        >
                            <Ionicons name="trash-outline" size={16} color="#fff" />
                            <Text style={styles.clearButtonText}>
                                Clear All ({bookmarks.length})
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    headerWrapper: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 20,
    },
    header: {
        paddingTop: Platform.OS === 'ios' ? 20 : 50,
        paddingHorizontal: 24,
        paddingBottom: 40,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
    },
    titleSection: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 10,
    },
    mainTitle: {
        fontSize: 36,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: 1,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 8,
    },
    countBadge: {
        marginTop: 16,
    },
    countBadgeGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 30,
        gap: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    countText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
    },

    // Rest of styles remain the same (cards and buttons)
    bookmarksListStyle: {
        padding: 20,
        paddingBottom: 100,
    },
    cardWrapper: { marginBottom: 18 },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 10,
        borderWidth: 1,
        borderColor: '#E0E7FF',
    },
    imageContainer: { position: 'relative', height: 180 },
    cardImage: { width: '100%', height: '100%' },
    imageOverlay: { ...StyleSheet.absoluteFillObject },
    categoryBadge: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: 'rgba(37, 99, 235, 0.95)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
    },
    categoryText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
    cardContent: { padding: 18 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
    cardTitle: { fontSize: 17, fontWeight: '700', color: '#1E293B', lineHeight: 24, flex: 1, marginRight: 12 },
    cardExcerpt: { fontSize: 14, color: '#475569', lineHeight: 20, marginBottom: 16 },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between' },
    footerItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    footerText: { fontSize: 13, color: '#64748B', fontWeight: '500' },
    footerSpacer: { height: 80 },

    clearButtonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        alignItems: 'center',
    },
    clearButton: {
        borderRadius: 24,
        overflow: 'hidden',
        shadowColor: '#DC2626',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 12,
    },
    clearButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 14,
        gap: 8,
    },
    clearButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },

    emptyContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
    emptyState: { alignItems: 'center', paddingVertical: 60 },
    emptyIconCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#EFF6FF', justifyContent: 'center', alignItems: 'center', marginBottom: 32 },
    emptyTitle: { fontSize: 24, fontWeight: '700', color: '#1E293B', marginBottom: 12 },
    emptySubtitle: { fontSize: 15, color: '#64748B', textAlign: 'center', lineHeight: 22, marginBottom: 36 },
    exploreBtn: { borderRadius: 20, overflow: 'hidden', elevation: 10 },
    exploreBtnGradient: { paddingHorizontal: 32, paddingVertical: 14 },
    exploreBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingText: { marginTop: 12, fontSize: 16, color: '#64748B' },
});