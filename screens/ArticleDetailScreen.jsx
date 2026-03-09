import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    StatusBar,
    Share,
    Alert,
    Platform,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useBookmark } from '../context/BookmarkContext';

const { width, height } = Dimensions.get('window');

export default function ArticleDetailScreen({ route, navigation }) {
    const { article } = route.params || {};
    const { toggleBookmark, isArticleBookmarked } = useBookmark();
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (article) {
            setIsBookmarked(isArticleBookmarked(article.id));
        }
    }, [article, isArticleBookmarked]);

    const handleBookmark = async () => {
        if (!article) return;

        try {
            setIsLoading(true);
            const result = await toggleBookmark(article);
            if (result.success) {
                setIsBookmarked(result.isBookmarked);
                Alert.alert(
                    result.isBookmarked ? 'Bookmarked!' : 'Removed from Bookmarks',
                    result.isBookmarked
                        ? 'Article saved to your bookmarks'
                        : 'Article removed from bookmarks',
                    [{ text: 'OK' }]
                );
            }
        } catch (error) {
            console.error('Bookmark error:', error);
            Alert.alert('Error', 'Failed to update bookmark');
        } finally {
            setIsLoading(false);
        }
    };

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Check out this article: ${article.title}\n\n${article.excerpt}`,
                title: article.title,
            });
        } catch (error) {
            console.error('Share error:', error);
        }
    };

    if (!article) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.errorContainer}>
                    <Ionicons name="alert-circle-outline" size={60} color="#2563eb" />
                    <Text style={styles.errorText}>Article not found</Text>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backButtonText}>Go Back</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <LinearGradient
                colors={['#2563eb', '#3b82f6']}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <TouchableOpacity
                        style={styles.backButtonHeader}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Article</Text>
                    <View style={styles.headerActions}>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={handleBookmark}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Ionicons name="time-outline" size={22} color="#fff" />
                            ) : isBookmarked ? (
                                <Ionicons name="bookmark" size={22} color="#fff" />
                            ) : (
                                <Ionicons name="bookmark-outline" size={22} color="#fff" />
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={handleShare}
                        >
                            <Ionicons name="share-outline" size={22} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>
            </LinearGradient>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                {/* Article Image */}
                <Image
                    source={{ uri: article.image || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop' }}
                    style={styles.articleImage}
                />

                {/* Article Content */}
                <View style={styles.contentContainer}>
                    {/* Category & Date */}
                    <View style={styles.metaContainer}>
                        <View style={styles.categoryBadge}>
                            <Text style={styles.categoryText}>{article.category || 'Technology'}</Text>
                        </View>
                        <Text style={styles.dateText}>
                            {article.date || '2 hours ago'} • {article.readTime || '5 min read'}
                        </Text>
                    </View>

                    {/* Title */}
                    <Text style={styles.title}>{article.title}</Text>

                    {/* Author Info */}
                    <View style={styles.authorContainer}>
                        <Image
                            source={{ uri: article.authorAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop' }}
                            style={styles.authorAvatar}
                        />
                        <View style={styles.authorInfo}>
                            <Text style={styles.authorName}>{article.author || 'John Doe'}</Text>
                            <Text style={styles.authorRole}>Senior Writer</Text>
                        </View>
                    </View>

                    {/* Article Body */}
                    <View style={styles.articleBody}>
                        <Text style={styles.articleText}>
                            {article.content || `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.`}
                        </Text>

                        {/* Key Takeaways */}
                        <View style={styles.keyTakeaways}>
                            <Text style={styles.keyTakeawaysTitle}>Key Takeaways</Text>
                            <View style={styles.takeawayItem}>
                                <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                                <Text style={styles.takeawayText}>Understanding the core concepts</Text>
                            </View>
                            <View style={styles.takeawayItem}>
                                <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                                <Text style={styles.takeawayText}>Practical applications in real-world scenarios</Text>
                            </View>
                            <View style={styles.takeawayItem}>
                                <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                                <Text style={styles.takeawayText}>Future trends and developments</Text>
                            </View>
                        </View>
                    </View>

                    {/* Tags */}
                    <View style={styles.tagsContainer}>
                        <Text style={styles.tagsTitle}>Tags:</Text>
                        <View style={styles.tagsList}>
                            {['Technology', 'Innovation', 'Future', 'AI', 'Digital'].map((tag, index) => (
                                <View key={index} style={styles.tagChip}>
                                    <Text style={styles.tagText}>{tag}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.bottomActions}>
                    <TouchableOpacity
                        style={styles.readLaterButton}
                        onPress={handleBookmark}
                        disabled={isLoading}
                    >
                        <Ionicons
                            name={isBookmarked ? "bookmark" : "bookmark-outline"}
                            size={20}
                            color={isBookmarked ? "#2563eb" : "#64748B"}
                        />
                        <Text style={[
                            styles.readLaterText,
                            { color: isBookmarked ? "#2563eb" : "#64748B" }
                        ]}>
                            {isBookmarked ? 'Bookmarked' : 'Save for Later'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.shareButton}
                        onPress={handleShare}
                    >
                        <Ionicons name="share-outline" size={20} color="#64748B" />
                        <Text style={styles.shareText}>Share Article</Text>
                    </TouchableOpacity>
                </View>

                {/* Related Articles */}
                <View style={styles.relatedContainer}>
                    <Text style={styles.relatedTitle}>Related Articles</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {[1, 2, 3].map((item) => (
                            <TouchableOpacity
                                key={item}
                                style={styles.relatedCard}
                                onPress={() => navigation.push('ArticleDetail', {
                                    article: {
                                        id: `related-${item}`,
                                        title: 'Related Article Title Here',
                                        excerpt: 'This is a brief description of the related article...',
                                        category: 'Technology',
                                        date: 'Yesterday',
                                        readTime: '4 min',
                                    }
                                })}
                            >
                                <Image
                                    source={{ uri: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&auto=format&fit=crop' }}
                                    style={styles.relatedImage}
                                />
                                <View style={styles.relatedContent}>
                                    <Text style={styles.relatedCategory}>Technology</Text>
                                    <Text style={styles.relatedCardTitle} numberOfLines={2}>
                                        The Future of Artificial Intelligence in Everyday Life
                                    </Text>
                                    <Text style={styles.relatedExcerpt} numberOfLines={2}>
                                        Exploring how AI will transform our daily routines and work environments.
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    header: {
        paddingTop: Platform.OS === 'ios' ? 40 : 50,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backButtonHeader: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
    },
    headerActions: {
        flexDirection: 'row',
        gap: 10,
    },
    actionButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollView: {
        flex: 1,
    },
    articleImage: {
        width: width,
        height: 250,
        resizeMode: 'cover',
    },
    contentContainer: {
        padding: 25,
    },
    metaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    categoryBadge: {
        backgroundColor: '#F5F3FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#2563eb',
    },
    dateText: {
        fontSize: 12,
        color: '#64748B',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 20,
        lineHeight: 34,
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    authorAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 15,
    },
    authorInfo: {
        flex: 1,
    },
    authorName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 4,
    },
    authorRole: {
        fontSize: 14,
        color: '#64748B',
    },
    articleBody: {
        marginBottom: 30,
    },
    articleText: {
        fontSize: 16,
        lineHeight: 26,
        color: '#475569',
        marginBottom: 30,
    },
    keyTakeaways: {
        backgroundColor: '#F0F9FF',
        borderRadius: 15,
        padding: 20,
        marginTop: 20,
    },
    keyTakeawaysTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 15,
    },
    takeawayItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    takeawayText: {
        fontSize: 14,
        color: '#475569',
        marginLeft: 10,
        flex: 1,
        lineHeight: 20,
    },
    tagsContainer: {
        marginBottom: 30,
    },
    tagsTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: 10,
    },
    tagsList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tagChip: {
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
    },
    tagText: {
        fontSize: 12,
        color: '#64748B',
    },
    bottomActions: {
        flexDirection: 'row',
        paddingHorizontal: 25,
        paddingBottom: 25,
        gap: 15,
    },
    readLaterButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F1F5F9',
        paddingVertical: 15,
        borderRadius: 12,
        gap: 8,
    },
    readLaterText: {
        fontSize: 14,
        fontWeight: '600',
    },
    shareButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F1F5F9',
        paddingVertical: 15,
        borderRadius: 12,
        gap: 8,
    },
    shareText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
    },
    relatedContainer: {
        paddingHorizontal: 25,
        paddingBottom: 40,
    },
    relatedTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 15,
    },
    relatedCard: {
        width: 280,
        backgroundColor: '#fff',
        borderRadius: 15,
        marginRight: 15,
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    relatedImage: {
        width: '100%',
        height: 150,
        resizeMode: 'cover',
    },
    relatedContent: {
        padding: 15,
    },
    relatedCategory: {
        fontSize: 11,
        fontWeight: '600',
        color: '#2563eb',
        marginBottom: 8,
    },
    relatedCardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 8,
        lineHeight: 20,
    },
    relatedExcerpt: {
        fontSize: 12,
        color: '#64748B',
        lineHeight: 16,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorText: {
        fontSize: 18,
        color: '#64748B',
        marginTop: 20,
        marginBottom: 30,
    },
    backButton: {
        backgroundColor: '#2563eb',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 12,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});