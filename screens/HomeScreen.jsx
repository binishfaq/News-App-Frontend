import React, { useEffect, useState, useCallback, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    ScrollView,
    RefreshControl,
    Animated,
    SafeAreaView,
    ActivityIndicator,
    StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useUser } from "../context/UserContext";
import { LinearGradient } from "expo-linear-gradient";

/* ---------------- MOCK NEWS DATA ---------------- */
const MOCK_NEWS = [
    {
        id: "1",
        title: "Tech Companies Invest Heavily in AI",
        description: "Artificial Intelligence is reshaping the future of technology.",
        image: "https://picsum.photos/400/250?1",
        category: "technology",
        readTime: "4 min read",
    },
    {
        id: "2",
        title: "Global Climate Summit Achieves Milestone",
        description: "World leaders agree on new climate policies.",
        image: "https://picsum.photos/400/250?2",
        category: "environment",
        readTime: "6 min read",
    },
    {
        id: "3",
        title: "Stock Market Shows Strong Recovery",
        description: "Markets rebound after recent downturn.",
        image: "https://picsum.photos/400/250?3",
        category: "business",
        readTime: "5 min read",
    },
    {
        id: "4",
        title: "New Breakthrough in Quantum Computing",
        description: "Scientists achieve quantum supremacy with new processor.",
        image: "https://picsum.photos/400/250?4",
        category: "technology",
        readTime: "7 min read",
    },
    {
        id: "5",
        title: "Renewable Energy Production Hits Record High",
        description: "Solar and wind power generation reaches new milestones.",
        image: "https://picsum.photos/400/250?5",
        category: "environment",
        readTime: "5 min read",
    },
];

/* ---------------- CATEGORIES ---------------- */
const CATEGORIES = [
    { id: "general", label: "General" },
    { id: "technology", label: "Technology" },
    { id: "business", label: "Business" },
    { id: "environment", label: "Environment" },
];

export default function HomeScreen() {
    const navigation = useNavigation();
    const { user } = useUser();

    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("general");
    const [bookmarks, setBookmarks] = useState([]);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scrollY = useRef(new Animated.Value(0)).current;

    /* ---------------- ANIMATED HEADER ---------------- */
    const headerHeight = scrollY.interpolate({
        inputRange: [0, 100],
        outputRange: [180, 120],
        extrapolate: 'clamp',
    });

    const headerOpacity = scrollY.interpolate({
        inputRange: [0, 80],
        outputRange: [1, 0.9],
        extrapolate: 'clamp',
    });

    const titleSize = scrollY.interpolate({
        inputRange: [0, 100],
        outputRange: [28, 22],
        extrapolate: 'clamp',
    });

    /* ---------------- LOAD BOOKMARKS ---------------- */
    const loadBookmarks = async () => {
        const saved = await AsyncStorage.getItem("bookmarks");
        setBookmarks(saved ? JSON.parse(saved) : []);
    };

    /* ---------------- LOAD NEWS ---------------- */
    const loadNews = () => {
        setLoading(true);
        setTimeout(() => {
            const filtered =
                selectedCategory === "general"
                    ? MOCK_NEWS
                    : MOCK_NEWS.filter(n => n.category === selectedCategory);
            setNews(filtered);
            setLoading(false);
        }, 800);
    };

    /* ---------------- TOGGLE BOOKMARK ---------------- */
    const toggleBookmark = async (item) => {
        let updated;
        if (bookmarks.find(b => b.id === item.id)) {
            updated = bookmarks.filter(b => b.id !== item.id);
        } else {
            updated = [...bookmarks, item];
        }
        setBookmarks(updated);
        await AsyncStorage.setItem("bookmarks", JSON.stringify(updated));
    };

    /* ---------------- EFFECTS ---------------- */
    useEffect(() => {
        loadBookmarks();
        loadNews();
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
        }).start();
    }, []);

    useEffect(() => {
        loadNews();
    }, [selectedCategory]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        loadNews();
        setTimeout(() => setRefreshing(false), 1000);
    }, []);

    /* ---------------- RENDER HEADER ---------------- */
    const renderHeader = () => (
        <Animated.View style={[styles.headerContainer, {
            height: headerHeight,
            opacity: headerOpacity,
        }]}>
            <LinearGradient
                colors={['#2563eb', '#1d4ed8', '#1e40af']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            {/* Top Header Bar */}
            <View style={styles.topHeader}>
                <View style={styles.headerLeft}>
                    <Ionicons name="newspaper-outline" size={24} color="#fff" />
                    <Animated.Text style={[styles.appName, { fontSize: titleSize }]}>
                        NewsPulse
                    </Animated.Text>
                </View>

                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate("Search")}>
                        <Ionicons name="search-outline" size={22} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate("Notifications")}>
                        <Ionicons name="notifications-outline" size={22} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
                        {user?.avatar ? (
                            <Image source={{ uri: user.avatar }} style={styles.avatar} />
                        ) : (
                            <View style={styles.avatarPlaceholder}>
                                <Ionicons name="person" size={20} color="#fff" />
                            </View>
                        )}
                    </TouchableOpacity>
                </View>
            </View>

            {/* Welcome Message */}
            <View style={styles.welcomeSection}>
                <Text style={styles.welcomeText}>
                    {user ? `Hello, ${user.name}!` : 'Welcome back!'}
                </Text>
                <Text style={styles.subtitle}>Stay updated with latest news</Text>
            </View>
        </Animated.View>
    );

    /* ---------------- RENDER ITEM ---------------- */
    const renderItem = ({ item }) => {
        const isBookmarked = bookmarks.some(b => b.id === item.id);
        return (
            <Animated.View style={{ opacity: fadeAnim }}>
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate("ArticleDetail", { article: item })}
                >
                    <Image source={{ uri: item.image }} style={styles.image} />
                    <View style={styles.cardContent}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.desc}>{item.description}</Text>

                        <View style={styles.cardFooter}>
                            <Text style={styles.readTime}>{item.readTime}</Text>
                            <TouchableOpacity onPress={() => toggleBookmark(item)}>
                                <Ionicons
                                    name={isBookmarked ? "bookmark" : "bookmark-outline"}
                                    size={22}
                                    color="#2563eb"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableOpacity>
            </Animated.View>
        );
    };

    /* ---------------- RENDER CONTENT ---------------- */
    const renderContent = () => (
        <View style={styles.contentContainer}>
            {/* CATEGORIES */}
            <View style={styles.categoryContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
                    {CATEGORIES.map(cat => (
                        <TouchableOpacity
                            key={cat.id}
                            style={[
                                styles.categoryChip,
                                selectedCategory === cat.id && styles.categoryActive,
                            ]}
                            onPress={() => setSelectedCategory(cat.id)}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === cat.id && styles.categoryTextActive,
                                ]}
                            >
                                {cat.label}
                            </Text>
                            {selectedCategory === cat.id && (
                                <View style={styles.activeIndicator} />
                            )}
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* SECTION TITLE */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Latest News</Text>
                <TouchableOpacity onPress={() => navigation.navigate("AllNews")}>
                    <Text style={styles.seeAll}>See All →</Text>
                </TouchableOpacity>
            </View>

            {/* NEWS LIST */}
            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#2563eb" />
                    <Text style={styles.loadingText}>Loading fresh content...</Text>
                </View>
            ) : (
                <FlatList
                    data={news}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    scrollEnabled={false}
                />
            )}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#2563eb" />

            {/* FIXED HEADER */}
            {renderHeader()}

            {/* SCROLLABLE CONTENT */}
            <Animated.ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: false }
                )}
                scrollEventThrottle={16}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={['#2563eb']}
                        tintColor="#2563eb"
                    />
                }
                // Add padding to prevent content from going under header
                contentInset={{ top: 180 }}
                contentOffset={{ y: -180 }}
            >
                {renderContent()}
            </Animated.ScrollView>
        </SafeAreaView>
    );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f8fafc",
    },

    container: {
        flex: 1,
        backgroundColor: "#f8fafc",
    },

    headerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        paddingHorizontal: 20,
        paddingTop: 20,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },

    topHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
        marginBottom: 20,
    },

    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },

    appName: {
        color: "#fff",
        fontWeight: "800",
        letterSpacing: 0.5,
    },

    headerRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },

    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },

    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },

    welcomeSection: {
        marginBottom: 20,
    },

    welcomeText: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 4,
    },

    subtitle: {
        color: "rgba(255, 255, 255, 0.9)",
        fontSize: 14,
        fontWeight: "400",
    },

    scrollView: {
        flex: 1,
        backgroundColor: 'transparent',
    },

    scrollContent: {
        flexGrow: 1,
        paddingTop: 180, // This should match the header height
    },

    contentContainer: {
        backgroundColor: "#f8fafc",
        minHeight: '100%',
    },

    categoryContainer: {
        backgroundColor: "#fff",
        paddingVertical: 16,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        marginTop: -25, // This creates the overlap effect
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },

    categoryRow: {
        paddingHorizontal: 20,
    },

    categoryChip: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: "#f1f5f9",
        borderRadius: 25,
        marginRight: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        flexDirection: 'row',
        alignItems: 'center',
    },

    categoryActive: {
        backgroundColor: "#2563eb",
    },

    categoryText: {
        color: "#4b5563",
        fontSize: 14,
        fontWeight: "600",
    },

    categoryTextActive: {
        color: "#fff",
    },

    activeIndicator: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#fff',
        marginLeft: 6,
    },

    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginTop: 24,
        marginBottom: 16,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#1f2937",
    },

    seeAll: {
        fontSize: 14,
        color: "#2563eb",
        fontWeight: "600",
    },

    loadingContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 60,
    },

    loadingText: {
        marginTop: 12,
        color: "#6b7280",
        fontSize: 14,
    },

    card: {
        backgroundColor: "#fff",
        borderRadius: 18,
        marginHorizontal: 20,
        marginBottom: 16,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },

    image: {
        width: "100%",
        height: 200
    },

    cardContent: {
        padding: 16
    },

    title: {
        fontSize: 17,
        fontWeight: "700",
        color: "#1f2937",
        lineHeight: 24
    },

    desc: {
        color: "#6b7280",
        marginVertical: 8,
        fontSize: 14,
        lineHeight: 20
    },

    cardFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 8,
    },

    readTime: {
        fontSize: 13,
        color: "#9ca3af",
        fontWeight: "500"
    },
});