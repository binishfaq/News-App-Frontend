import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    StatusBar,
    TextInput,
    Modal,
    Animated,
    Dimensions,
    Easing,
    Alert,
    Switch,
    ActivityIndicator,
    Platform,
    Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../context/UserContext';
import * as ImagePicker from 'expo-image-picker';

const { width, height } = Dimensions.get('window');

export default function ProfileScreen({ navigation }) {
    const { user: globalUser, updateUser, logoutUser } = useUser();

    const defaultUser = {
        name: "UserName",
        email: "user@example.com",
        bio: "Bio",
        location: "Location",
        avatar: "https://i.pinimg.com/736x/8b/16/7a/8b167af653c2399dd93b952a48740620.jpg",
        joinDate: "January 2024",
        preferences: {
            notifications: true,
            darkMode: false,
            emailDigest: true,
            offlineReading: true,
        }
    };

    const [user, setUser] = useState(defaultUser);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState(defaultUser);
    const [activeTab, setActiveTab] = useState('settings');
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [showTermsModal, setShowTermsModal] = useState(false);

    const getPreferences = () => user.preferences || defaultUser.preferences;

    // Enhanced Premium Animations
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(60)).current;
    const scaleAnim = useRef(new Animated.Value(0.9)).current;
    const avatarPulse = useRef(new Animated.Value(1)).current;
    const ringRotate = useRef(new Animated.Value(0)).current;
    const glowOpacity = useRef(new Animated.Value(0.6)).current;
    const cardStagger = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (globalUser) {
            const mergedUser = {
                ...defaultUser,
                ...globalUser,
                preferences: { ...defaultUser.preferences, ...(globalUser.preferences || {}) },
            };
            setUser(mergedUser);
            setEditData(mergedUser);
        }

        Animated.sequence([
            Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.parallel([
                Animated.spring(slideAnim, { toValue: 0, friction: 7, tension: 80, useNativeDriver: true }),
                Animated.spring(scaleAnim, { toValue: 1, friction: 8, tension: 100, useNativeDriver: true }),
            ]),
        ]).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(avatarPulse, { toValue: 1.04, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                Animated.timing(avatarPulse, { toValue: 1, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            ])
        ).start();

        Animated.loop(
            Animated.timing(ringRotate, {
                toValue: 1,
                duration: 20000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(glowOpacity, { toValue: 1, duration: 1800, useNativeDriver: true }),
                Animated.timing(glowOpacity, { toValue: 0.6, duration: 1800, useNativeDriver: true }),
            ])
        ).start();

        Animated.stagger(150, [
            Animated.spring(cardStagger, { toValue: 1, friction: 8, useNativeDriver: true }),
        ]).start();
    }, [globalUser]);

    const ringRotation = ringRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const handleEditProfile = () => {
        setIsEditing(true);
        setEditData({ ...user });
    };

    const handleSaveProfile = async () => {
        setLoading(true);
        try {
            const result = await updateUser(editData);
            if (result.success) {
                setUser(editData);
                setIsEditing(false);
                Alert.alert('Success', 'Profile updated successfully');
            } else {
                Alert.alert('Error', 'Failed to update profile');
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const pickImage = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });

            if (!result.canceled) {
                setEditData({ ...editData, avatar: result.assets[0].uri });
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to pick image');
        }
    };

    const performLogout = async () => {
        try {
            setIsLoggingOut(true);
            const result = await logoutUser();
            if (result.success) {
                navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
            }
        } catch (error) {
            Alert.alert('Logout Error', 'Failed to logout.');
        } finally {
            setIsLoggingOut(false);
        }
    };

    const handleLogout = () => {
        Alert.alert("Logout", "Are you sure you want to logout?", [
            { text: "Cancel", style: "cancel" },
            { text: "Logout", style: "destructive", onPress: performLogout }
        ]);
    };

    const tabs = [
        { id: 'settings', label: 'Settings', icon: 'settings-outline' },
    ];

    const renderEditModal = () => (
        <Modal visible={isEditing} animationType="slide" transparent={true} onRequestClose={() => setIsEditing(false)}>
            <View style={styles.modalOverlay}>
                <Animated.View style={[
                    styles.modalContainer,
                    { opacity: fadeAnim, transform: [{ translateY: slideAnim }, { scale: scaleAnim }] }
                ]}>
                    <LinearGradient colors={['#2563eb', '#3b82f6']} style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Edit Profile</Text>
                        <TouchableOpacity onPress={() => setIsEditing(false)}>
                            <Ionicons name="close" size={26} color="#fff" />
                        </TouchableOpacity>
                    </LinearGradient>

                    <ScrollView style={styles.modalContent}>
                        <View style={styles.avatarEditContainer}>
                            <Animated.View style={{ transform: [{ scale: avatarPulse }] }}>
                                <Image source={{ uri: editData.avatar || defaultUser.avatar }} style={styles.avatarEdit} />
                            </Animated.View>
                            <TouchableOpacity style={styles.changePhotoButton} onPress={pickImage}>
                                <MaterialCommunityIcons name="camera-plus" size={22} color="#fff" />
                                <Text style={styles.changePhotoText}>Change Photo</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Full Name</Text>
                            <TextInput style={styles.formInput} value={editData.name} onChangeText={(t) => setEditData({ ...editData, name: t })} />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Email</Text>
                            <TextInput style={styles.formInput} value={editData.email} onChangeText={(t) => setEditData({ ...editData, email: t })} keyboardType="email-address" />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Bio</Text>
                            <TextInput style={[styles.formInput, styles.textArea]} value={editData.bio} onChangeText={(t) => setEditData({ ...editData, bio: t })} multiline />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Location</Text>
                            <TextInput style={styles.formInput} value={editData.location} onChangeText={(t) => setEditData({ ...editData, location: t })} />
                        </View>
                    </ScrollView>

                    <View style={styles.modalActions}>
                        <TouchableOpacity style={styles.cancelButton} onPress={() => setIsEditing(false)}>
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile} disabled={loading}>
                            <LinearGradient colors={['#2563eb', '#3b82f6']} style={styles.saveButtonGradient}>
                                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveButtonText}>Save Changes</Text>}
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );

    const renderTermsModal = () => (
        <Modal visible={showTermsModal} animationType="slide" transparent={true} onRequestClose={() => setShowTermsModal(false)}>
            <View style={styles.modalOverlay}>
                <Animated.View style={[styles.termsModalContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
                    <LinearGradient colors={['#2563eb', '#3b82f6']} style={styles.termsModalHeader}>
                        <Text style={styles.termsModalTitle}>Terms & Conditions</Text>
                        <TouchableOpacity onPress={() => setShowTermsModal(false)}>
                            <Ionicons name="close" size={26} color="#fff" />
                        </TouchableOpacity>
                    </LinearGradient>
                    <ScrollView style={styles.termsModalContent}>
                        <Text style={styles.termsText}>
                            By using this application, you agree to our terms of service and privacy policy. Enjoy unlimited access, ad-free reading, and premium features.
                        </Text>
                        <Text style={styles.termsLastUpdated}>Last updated: December 29, 2025</Text>
                    </ScrollView>
                    <TouchableOpacity style={styles.agreeButton} onPress={() => setShowTermsModal(false)}>
                        <Text style={styles.agreeButtonText}>I Agree</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Modal>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <LinearGradient colors={['#4829e1', '#0f0f31', '#141c51']} style={styles.headerGradient}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-back" size={24} color="#fff" />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.iconButton} onPress={handleEditProfile}>
                            <Feather name="edit-3" size={22} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    <Animated.View style={[styles.avatarContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
                        <Animated.View style={[styles.avatarWrapper, { transform: [{ scale: avatarPulse }] }]}>
                            <Image
                                source={{ uri: user.avatar || defaultUser.avatar }}
                                style={styles.avatar}
                                resizeMode="cover"
                            />

                            <Animated.View style={[styles.glowRing, { opacity: glowOpacity, transform: [{ rotate: ringRotation }] }]} />
                            <Animated.View style={[styles.glowRingInner, { opacity: glowOpacity }]} />
                        </Animated.View>

                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.userEmail}>{user.email}</Text>
                    </Animated.View>
                </LinearGradient>
            </View>

            <Animated.ScrollView contentContainerStyle={styles.scrollContent}>
                <Animated.View style={[styles.infoCard, { opacity: cardStagger, transform: [{ scale: cardStagger.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] }]}>
                    <Ionicons name="calendar-outline" size={26} color="#60a5fa" />
                    <View style={styles.infoContent}>
                        <Text style={styles.infoLabel}>Member Since</Text>
                        <Text style={styles.infoValue}>{user.joinDate || defaultUser.joinDate}</Text>
                    </View>
                </Animated.View>

                <Animated.View style={[styles.infoCard, { opacity: cardStagger, transform: [{ scale: cardStagger.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] }]}>
                    <Ionicons name="location-outline" size={26} color="#60a5fa" />
                    <View style={styles.infoContent}>
                        <Text style={styles.infoLabel}>Location</Text>
                        <Text style={styles.infoValue}>{user.location || 'Not specified'}</Text>
                    </View>
                </Animated.View>

                <Animated.View style={[styles.bioCard, { opacity: cardStagger, transform: [{ scale: cardStagger.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] }]}>
                    <Text style={styles.bioTitle}>About Me</Text>
                    <Text style={styles.bioText}>
                        {user.bio || 'No bio yet. Tap the edit icon in the top right to add one.'}
                    </Text>
                </Animated.View>
                <Animated.View style={[styles.settingsCard, { opacity: cardStagger, transform: [{ scale: cardStagger.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] }]}>
                    <Text style={styles.sectionTitle}>Preferences</Text>

                    <View style={styles.settingItem}>
                        <View style={styles.settingLeft}>
                            <Ionicons name="notifications-outline" size={22} color="#93c5fd" />
                            <Text style={styles.settingLabel}>Push Notifications</Text>
                        </View>
                        <Switch
                            value={getPreferences().notifications}
                            onValueChange={(v) => updateUser({ preferences: { ...getPreferences(), notifications: v } })}
                            trackColor={{ true: '#60a5fa' }}
                            thumbColor="#fff"
                        />
                    </View>

                    <View style={styles.settingItem}>
                        <View style={styles.settingLeft}>
                            <Ionicons name="moon-outline" size={22} color="#93c5fd" />
                            <Text style={styles.settingLabel}>Dark Mode</Text>
                        </View>
                        <Switch
                            value={getPreferences().darkMode}
                            onValueChange={(v) => updateUser({ preferences: { ...getPreferences(), darkMode: v } })}
                            trackColor={{ true: '#60a5fa' }}
                            thumbColor="#fff"
                        />
                    </View>

                    <View style={styles.settingItem}>
                        <View style={styles.settingLeft}>
                            <Ionicons name="mail-outline" size={22} color="#93c5fd" />
                            <Text style={styles.settingLabel}>Email Digest</Text>
                        </View>
                        <Switch
                            value={getPreferences().emailDigest}
                            onValueChange={(v) => updateUser({ preferences: { ...getPreferences(), emailDigest: v } })}
                            trackColor={{ true: '#60a5fa' }}
                            thumbColor="#fff"
                        />
                    </View>

                    <View style={styles.settingItem}>
                        <View style={styles.settingLeft}>
                            <Ionicons name="cloud-offline-outline" size={22} color="#93c5fd" />
                            <Text style={styles.settingLabel}>Offline Reading</Text>
                        </View>
                        <Switch
                            value={getPreferences().offlineReading}
                            onValueChange={(v) => updateUser({ preferences: { ...getPreferences(), offlineReading: v } })}
                            trackColor={{ true: '#60a5fa' }}
                            thumbColor="#fff"
                        />
                    </View>
                </Animated.View>

                <Animated.View style={[styles.legalCard, { opacity: cardStagger, transform: [{ scale: cardStagger.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] }]}>
                    <Text style={styles.sectionTitle}>Legal & Support</Text>

                    <TouchableOpacity style={styles.legalItem} onPress={() => setShowTermsModal(true)}>
                        <Text style={styles.legalLabel}>Terms & Conditions</Text>
                        <Ionicons name="chevron-forward" size={22} color="#93c5fd" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.legalItem} onPress={() => Linking.openURL('https://example.com/privacy')}>
                        <Text style={styles.legalLabel}>Privacy Policy</Text>
                        <Ionicons name="chevron-forward" size={22} color="#93c5fd" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.legalItem} onPress={() => Linking.openURL('mailto:support@readify.com')}>
                        <Text style={styles.legalLabel}>Contact Support</Text>
                        <Ionicons name="chevron-forward" size={22} color="#93c5fd" />
                    </TouchableOpacity>
                </Animated.View>

                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} disabled={isLoggingOut}>
                    <Text style={styles.logoutText}>
                        {isLoggingOut ? 'Logging out...' : 'Logout'}
                    </Text>
                </TouchableOpacity>
            </Animated.ScrollView>

            {renderEditModal()}
            {renderTermsModal()}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f172a' },

    header: { height: height * 0.38 },
    headerGradient: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
    headerTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
    iconButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },

    avatarContainer: { alignItems: 'center' },
    avatarWrapper: { position: 'relative', marginBottom: 24 },
    avatar: { width: 130, height: 130, borderRadius: 65, borderWidth: 5, borderColor: '#60a5fa' },
    glowRing: { position: 'absolute', top: -15, left: -15, right: -15, bottom: -15, borderRadius: 80, borderWidth: 3, borderColor: '#60a5fa' },
    glowRingInner: { position: 'absolute', top: -8, left: -8, right: -8, bottom: -8, borderRadius: 76, borderWidth: 2, borderColor: '#93c5fd' },
    userName: { fontSize: 30, fontWeight: '800', color: '#fff', marginBottom: 6 },
    userEmail: { fontSize: 17, color: '#93c5fd' },

    scrollContent: { padding: 20, paddingTop: 40, paddingBottom: 60 },

    infoCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(30,58,138,0.4)', borderRadius: 20, padding: 22, marginBottom: 18 },
    infoContent: { marginLeft: 20, flex: 1 },
    infoLabel: { fontSize: 14, color: '#93c5fd' },
    infoValue: { fontSize: 19, fontWeight: '700', color: '#fff', marginTop: 6 },

    bioCard: { backgroundColor: 'rgba(30,58,138,0.4)', borderRadius: 24, padding: 28, marginBottom: 20 },
    bioTitle: { fontSize: 21, fontWeight: '700', color: '#60a5fa', marginBottom: 16 },
    bioText: { fontSize: 16, lineHeight: 26, color: '#e0f2fe' },

    settingsCard: { backgroundColor: 'rgba(30,58,138,0.4)', borderRadius: 24, padding: 28, marginBottom: 20 },
    sectionTitle: { fontSize: 21, fontWeight: '700', color: '#60a5fa', marginBottom: 24 },
    settingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: 'rgba(96,165,250,0.2)' },
    settingLeft: { flexDirection: 'row', alignItems: 'center' },
    settingLabel: { marginLeft: 16, fontSize: 17, color: '#e0f2fe' },

    legalCard: { backgroundColor: 'rgba(30,58,138,0.4)', borderRadius: 24, padding: 28, marginBottom: 30 },
    legalItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: 'rgba(96,165,250,0.2)' },
    legalLabel: { fontSize: 17, color: '#e0f2fe' },

    logoutButton: { backgroundColor: 'blue', borderRadius: 20, padding: 20, alignItems: 'center' },
    logoutText: { fontSize: 18, fontWeight: '700', color: 'white' },

    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
    modalContainer: { backgroundColor: '#fff', borderTopLeftRadius: 32, borderTopRightRadius: 32, maxHeight: '90%' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 28 },
    modalTitle: { fontSize: 24, fontWeight: '700', color: '#fff' },
    modalContent: { padding: 28 },
    avatarEditContainer: { alignItems: 'center', marginBottom: 32 },
    avatarEdit: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: '#3b82f6' },
    changePhotoButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2563eb', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 30, marginTop: 16, gap: 10 },
    changePhotoText: { color: '#fff', fontWeight: '700', fontSize: 15 },
    formGroup: { marginBottom: 24 },
    formLabel: { fontSize: 15, color: '#4b5563', marginBottom: 10 },
    formInput: { backgroundColor: '#f3f4f6', borderRadius: 16, padding: 16, fontSize: 16, color: '#1f2937' },
    textArea: { height: 120, textAlignVertical: 'top' },
    modalActions: { flexDirection: 'row', padding: 28, gap: 16 },
    cancelButton: { flex: 1, padding: 16, backgroundColor: '#e5e7eb', borderRadius: 16, alignItems: 'center' },
    cancelButtonText: { fontSize: 16, color: '#6b7280', fontWeight: '600' },
    saveButton: { flex: 2, borderRadius: 16, overflow: 'hidden' },
    saveButtonGradient: { padding: 16, alignItems: 'center', justifyContent: 'center' },
    saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

    termsModalContainer: { backgroundColor: '#fff', margin: 20, borderRadius: 28, overflow: 'hidden', maxHeight: '85%' },
    termsModalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 28 },
    termsModalTitle: { fontSize: 24, fontWeight: '700', color: '#fff' },
    termsModalContent: { paddingHorizontal: 28, paddingBottom: 20 },
    termsText: { fontSize: 15, lineHeight: 24, color: '#4b5563' },
    termsLastUpdated: { fontSize: 13, color: '#9ca3af', textAlign: 'center', marginTop: 30, fontStyle: 'italic' },
    agreeButton: { backgroundColor: '#2563eb', padding: 18, margin: 20, borderRadius: 16, alignItems: 'center' },
    agreeButtonText: { fontSize: 17, fontWeight: '700', color: '#fff' },
});