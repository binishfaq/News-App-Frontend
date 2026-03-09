// screens/SettingsScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
    const navigation = useNavigation();
    const [settings, setSettings] = useState({
        notifications: true,
        darkMode: false,
        dataSaver: true,
        autoPlay: false,
        breakingNews: true,
        emailDigest: false,
        offlineReading: true,
    });

    const handleSettingToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await AsyncStorage.removeItem('currentUser');
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                        });
                    },
                },
            ]
        );
    };

    const settingsSections = [
        {
            title: 'Preferences',
            items: [
                { key: 'notifications', icon: 'notifications-outline', label: 'Push Notifications', description: 'Get notified about breaking news' },
                { key: 'darkMode', icon: 'moon-outline', label: 'Dark Mode', description: 'Use dark theme' },
                { key: 'dataSaver', icon: 'cellular-outline', label: 'Data Saver', description: 'Reduce data usage' },
                { key: 'autoPlay', icon: 'play-circle-outline', label: 'Auto-play Videos', description: 'Videos play automatically' },
            ],
        },
        {
            title: 'News Preferences',
            items: [
                { key: 'breakingNews', icon: 'flash-outline', label: 'Breaking News Alerts', description: 'Get urgent news notifications' },
                { key: 'emailDigest', icon: 'mail-outline', label: 'Email Digest', description: 'Daily news summary via email' },
                { key: 'offlineReading', icon: 'download-outline', label: 'Offline Reading', description: 'Save articles for offline' },
            ],
        },
        {
            title: 'Account',
            items: [
                { icon: 'person-outline', label: 'Edit Profile', action: () => navigation.navigate('Profile') },
                { icon: 'shield-outline', label: 'Privacy & Security', action: () => Alert.alert('Privacy', 'Privacy settings coming soon') },
                { icon: 'help-circle-outline', label: 'Help & Support', action: () => Alert.alert('Help', 'Help center coming soon') },
                { icon: 'document-text-outline', label: 'Terms & Conditions', action: () => Alert.alert('Terms', 'Terms coming soon') },
            ],
        },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#1e293b" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView style={styles.content}>
                {settingsSections.map((section, sectionIndex) => (
                    <View key={sectionIndex} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        <View style={styles.sectionContent}>
                            {section.items.map((item, itemIndex) => (
                                <View key={itemIndex} style={styles.settingItem}>
                                    <View style={styles.settingInfo}>
                                        <View style={styles.settingIcon}>
                                            <Ionicons name={item.icon} size={22} color="#64748b" />
                                        </View>
                                        <View style={styles.settingText}>
                                            <Text style={styles.settingLabel}>{item.label}</Text>
                                            <Text style={styles.settingDescription}>{item.description}</Text>
                                        </View>
                                    </View>
                                    {item.key ? (
                                        <Switch
                                            value={settings[item.key]}
                                            onValueChange={() => handleSettingToggle(item.key)}
                                            trackColor={{ false: '#e2e8f0', true: '#2563eb' }}
                                            thumbColor="#ffffff"
                                        />
                                    ) : (
                                        <TouchableOpacity onPress={item.action}>
                                            <Ionicons name="chevron-forward" size={20} color="#cbd5e1" />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            ))}
                        </View>
                    </View>
                ))}

                {/* App Info */}
                <View style={styles.appInfoSection}>
                    <View style={styles.appInfoCard}>
                        <Ionicons name="newspaper" size={32} color="#2563eb" />
                        <View style={styles.appInfoText}>
                            <Text style={styles.appName}>NewsPulse Pro</Text>
                            <Text style={styles.appVersion}>Version 2.0.1</Text>
                        </View>
                    </View>
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={22} color="#ef4444" />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <Text style={styles.footerText}>© 2024 NewsPulse. All rights reserved.</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1e293b',
    },
    content: {
        flex: 1,
    },
    section: {
        marginTop: 20,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#64748b',
        marginBottom: 15,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    sectionContent: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#f1f5f9',
        overflow: 'hidden',
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
    },
    settingInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#f8fafc',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    settingText: {
        flex: 1,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1e293b',
        marginBottom: 3,
    },
    settingDescription: {
        fontSize: 13,
        color: '#64748b',
        lineHeight: 16,
    },
    appInfoSection: {
        marginTop: 25,
        paddingHorizontal: 20,
    },
    appInfoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    appInfoText: {
        marginLeft: 15,
        flex: 1,
    },
    appName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 3,
    },
    appVersion: {
        fontSize: 14,
        color: '#64748b',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fef2f2',
        marginHorizontal: 20,
        marginTop: 30,
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#fee2e2',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ef4444',
        marginLeft: 10,
    },
    footerText: {
        textAlign: 'center',
        fontSize: 12,
        color: '#94a3b8',
        marginTop: 25,
        marginBottom: 20,
    },
});