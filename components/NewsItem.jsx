import React from 'react';
import {
    TouchableOpacity,
    Image,
    Text,
    View,
    StyleSheet,
    Animated
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const NewsItem = ({ item, index, selectedCategory, categories, fadeAnim, toggleBookmark }) => {
    const navigation = useNavigation();

    const handlePress = () => {
        navigation.navigate('ArticleDetail', { article: item });
    };

    const articleTime = new Date(item.publishedAt);
    const timeString = articleTime.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });

    return (
        <Animated.View
            style={[
                styles.newsCard,
                {
                    opacity: fadeAnim,
                    transform: [{
                        translateY: fadeAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [20, 0]
                        })
                    }]
                }
            ]}
        >
            <TouchableOpacity
                onPress={handlePress}
                activeOpacity={0.7}
                style={styles.newsTouchable}
            >
                {item.urlToImage ? (
                    <Image
                        source={{ uri: item.urlToImage }}
                        style={styles.newsImage}
                        resizeMode="cover"
                    />
                ) : (
                    <View style={styles.newsImagePlaceholder}>
                        <Ionicons name="newspaper" size={40} color="#94a3b8" />
                    </View>
                )}

                <View style={styles.newsContent}>
                    <View style={styles.newsHeader}>
                        <View style={styles.categoryTag}>
                            <Ionicons
                                name={categories?.find(c => c.id === selectedCategory)?.icon || 'newspaper'}
                                size={12}
                                color="#4f46e5"
                            />
                            <Text style={styles.categoryText}>
                                {item.source?.name || selectedCategory?.charAt(0).toUpperCase() + selectedCategory?.slice(1)}
                            </Text>
                        </View>

                        <View style={styles.timeBadge}>
                            <Ionicons name="time-outline" size={10} color="#fff" />
                            <Text style={styles.timeBadgeText}>{timeString}</Text>
                        </View>
                    </View>

                    <Text style={styles.newsTitle} numberOfLines={2}>
                        {item.title}
                    </Text>

                    {item.description && (
                        <Text style={styles.newsDescription} numberOfLines={2}>
                            {item.description}
                        </Text>
                    )}

                    <View style={styles.newsFooter}>
                        <TouchableOpacity
                            onPress={() => toggleBookmark(item)}
                            style={styles.bookmarkButton}
                        >
                            <Ionicons
                                name={item.isBookmarked ? "bookmark" : "bookmark-outline"}
                                size={20}
                                color={item.isBookmarked ? "#4f46e5" : "#666"}
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.readMoreButton}
                            onPress={handlePress}
                        >
                            <Text style={styles.readMoreText}>Read More →</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    newsCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    newsTouchable: {
        flex: 1,
    },
    newsImage: {
        width: '100%',
        height: 180,
    },
    newsImagePlaceholder: {
        width: '100%',
        height: 180,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    newsContent: {
        padding: 16,
    },
    newsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    categoryTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e0e7ff',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    categoryText: {
        color: '#4f46e5',
        fontSize: 12,
        fontWeight: '600',
        marginLeft: 5,
    },
    timeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4f46e5',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    timeBadgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '600',
        marginLeft: 4,
    },
    newsTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1e293b',
        lineHeight: 22,
        marginBottom: 8,
    },
    newsDescription: {
        fontSize: 14,
        color: '#64748b',
        lineHeight: 20,
        marginBottom: 12,
    },
    newsFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
        paddingTop: 12,
    },
    bookmarkButton: {
        padding: 4,
    },
    readMoreButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#f1f5f9',
        borderRadius: 15,
    },
    readMoreText: {
        color: '#4f46e5',
        fontSize: 12,
        fontWeight: '600',
    },
});

export default NewsItem;