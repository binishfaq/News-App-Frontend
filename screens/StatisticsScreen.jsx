// File: ./screens/StatisticsScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useUser } from '../context/UserContext';

export default function StatisticsScreen() {
    const { user } = useUser();

    // Calculate statistics
    const savedCount = user?.preferences?.savedArticles?.length || 0;
    const readCount = user?.preferences?.readArticles?.length || 0;
    const categoryStats = user?.preferences?.categories || [];
    const registrationDate = user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString()
        : 'Not available';

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Your Statistics</Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Articles Summary</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{savedCount}</Text>
                        <Text style={styles.statLabel}>Saved Articles</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{readCount}</Text>
                        <Text style={styles.statLabel}>Articles Read</Text>
                    </View>
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Reading Preferences</Text>
                <Text style={styles.statLabel}>Favorite Categories:</Text>
                <View style={styles.categoriesContainer}>
                    {categoryStats.map((category, index) => (
                        <View key={index} style={styles.categoryChip}>
                            <Text style={styles.categoryText}>
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Account Info</Text>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>User Type:</Text>
                    <Text style={styles.infoValue}>
                        {user?.isGuest ? 'Guest User' : 'Registered User'}
                    </Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Member Since:</Text>
                    <Text style={styles.infoValue}>{registrationDate}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Preferred View:</Text>
                    <Text style={styles.infoValue}>
                        {user?.preferences?.preferredView === 'grid' ? 'Grid View' : 'List View'}
                    </Text>
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Reading Insights</Text>
                {readCount === 0 ? (
                    <Text style={styles.insightText}>Start reading articles to see insights here!</Text>
                ) : (
                    <>
                        <Text style={styles.insightText}>
                            You've read {readCount} article{readCount !== 1 ? 's' : ''} so far.
                        </Text>
                        <Text style={styles.insightText}>
                            You have {savedCount} article{savedCount !== 1 ? 's' : ''} saved for later.
                        </Text>
                        {readCount > 10 && (
                            <Text style={styles.insightText}>Great reading streak! Keep it up! 📚</Text>
                        )}
                    </>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
        textAlign: 'center',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#2c3e50',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 10,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#3498db',
    },
    statLabel: {
        fontSize: 14,
        color: '#7f8c8d',
        marginTop: 5,
    },
    categoriesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
    },
    categoryChip: {
        backgroundColor: '#e0f7fa',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 8,
        marginBottom: 8,
    },
    categoryText: {
        color: '#00796b',
        fontSize: 12,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#ecf0f1',
    },
    infoLabel: {
        fontSize: 14,
        color: '#7f8c8d',
    },
    infoValue: {
        fontSize: 14,
        color: '#2c3e50',
        fontWeight: '500',
    },
    insightText: {
        fontSize: 16,
        color: '#34495e',
        marginVertical: 4,
        lineHeight: 22,
    },
});