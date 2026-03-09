// screens/SearchScreen.js
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    Keyboard,
    ActivityIndicator,
    Platform,
    StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const PREMIUM_COLORS = {
    primary: '#2563eb',
    primaryDark: '#1D4ED8',
    accent: '#3B82F6',
};

export default function SearchScreen() {
    const navigation = useNavigation();

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [recentSearches, setRecentSearches] = useState([]);

    // Mock data
    const mockArticles = [
        {
            id: '1',
            title: 'AI Revolution in Healthcare 2024',
            description: 'How artificial intelligence is transforming medical diagnosis and treatment.',
            category: 'Technology',
            image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&auto=format&fit=crop',
            source: 'Tech News',
            time: '5 min read',
        },
        {
            id: '2',
            title: 'Global Economy Outlook 2024',
            description: 'Experts predict economic trends and market movements for the coming year.',
            category: 'Business',
            image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop',
            source: 'Financial Times',
            time: '7 min read',
        },
        {
            id: '3',
            title: 'New Breakthrough in Renewable Energy',
            description: 'Scientists develop more efficient solar panels that could revolutionize clean energy.',
            category: 'Science',
            image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&auto=format&fit=crop',
            source: 'Science Daily',
            time: '4 min read',
        },
    ];

    useEffect(() => {
        setRecentSearches(['Artificial Intelligence', 'Climate Change', 'Space Exploration']);
    }, []);

    const handleSearch = () => {
        if (!searchQuery.trim()) return;

        Keyboard.dismiss();
        setLoading(true);

        // Prevent duplicate recent searches (case-insensitive)
        if (
            !recentSearches.some(
                item => item.toLowerCase() === searchQuery.toLowerCase()
            )
        ) {
            setRecentSearches(prev => [searchQuery, ...prev.slice(0, 4)]);
        }

        setTimeout(() => {
            const filtered = mockArticles.filter(article =>
                article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                article.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                article.description.toLowerCase().includes(searchQuery.toLowerCase())
            );

            setSearchResults(filtered);
            setLoading(false);
        }, 1000);
    };

    const clearSearch = () => {
        setSearchQuery('');
        setSearchResults([]);
        Keyboard.dismiss();
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('ArticleDetail', { article: item })}
        >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
                <View style={styles.footer}>
                    <Text style={styles.category}>{item.category}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={PREMIUM_COLORS.primaryDark}
            />

            {/* Header */}
            <LinearGradient
                colors={[PREMIUM_COLORS.primaryDark, PREMIUM_COLORS.primary]}
                style={styles.header}
            >
                <Text style={styles.headerTitle}>Search</Text>

                <View style={styles.searchBar}>
                    <Ionicons name="search-outline" size={20} color="#E2E8F0" />
                    <TextInput
                        style={styles.input}
                        placeholder="Search articles..."
                        placeholderTextColor="#CBD5E1"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleSearch}
                        returnKeyType="search"
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={clearSearch}>
                            <Ionicons name="close-circle" size={20} color="#E2E8F0" />
                        </TouchableOpacity>
                    )}
                </View>
            </LinearGradient>

            {/* Results */}
            <FlatList
                data={searchResults}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                ListEmptyComponent={() => (
                    <View style={styles.empty}>
                        {loading ? (
                            <ActivityIndicator size="large" color={PREMIUM_COLORS.primary} />
                        ) : (
                            <Text style={styles.emptyText}>
                                {searchQuery ? 'No results found' : 'Search for articles'}
                            </Text>
                        )}
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },

    header: {
        padding: 24,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },

    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 16,
    },

    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        paddingHorizontal: 16,
        height: 50,
    },

    input: {
        flex: 1,
        marginHorizontal: 10,
        color: '#FFF',
        fontSize: 16,
    },

    list: {
        padding: 20,
    },

    card: {
        backgroundColor: '#FFF',
        borderRadius: 18,
        marginBottom: 16,
        overflow: 'hidden',
        elevation: 6,
    },

    image: {
        height: 160,
        width: '100%',
    },

    content: {
        padding: 16,
    },

    title: {
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 6,
    },

    desc: {
        fontSize: 14,
        color: '#475569',
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    category: {
        color: PREMIUM_COLORS.primary,
        fontWeight: '700',
    },

    time: {
        color: '#94A3B8',
        fontSize: 12,
    },

    empty: {
        alignItems: 'center',
        marginTop: 80,
    },

    emptyText: {
        fontSize: 16,
        color: '#64748B',
    },
});
