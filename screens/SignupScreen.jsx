import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ImageBackground,
    Animated,
    Dimensions,
    SafeAreaView,
    ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function SignupScreen({ navigation, onLoginSuccess }) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [scaleAnim] = useState(new Animated.Value(1));
    const [formStep, setFormStep] = useState(1);

    const handleNextStep = () => {
        if (formStep === 1) {
            if (!fullName || !email) {
                Alert.alert('Error', 'Please fill in all fields');
                return;
            }
            setFormStep(2);
        } else {
            handleSignup();
        }
    };

    const handlePreviousStep = () => {
        setFormStep(1);
    };

    const handleSignup = () => {
        if (!password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);

        // Button press animation
        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();

        // Simple demo: Accept any signup
        setTimeout(() => {
            onLoginSuccess('demo_token_12345');
            setIsLoading(false);
        }, 1500);
    };

    const renderProgressSteps = () => {
        return (
            <View style={styles.progressContainer}>
                <View style={styles.progressStep}>
                    <View style={[styles.stepCircle, formStep >= 1 && styles.activeStepCircle]}>
                        <Text style={[styles.stepText, formStep >= 1 && styles.activeStepText]}>1</Text>
                    </View>
                    <Text style={[styles.stepLabel, formStep >= 1 && styles.activeStepLabel]}>Personal</Text>
                </View>

                <View style={[styles.progressLine, formStep >= 2 && styles.activeProgressLine]} />

                <View style={styles.progressStep}>
                    <View style={[styles.stepCircle, formStep >= 2 && styles.activeStepCircle]}>
                        <Text style={[styles.stepText, formStep >= 2 && styles.activeStepText]}>2</Text>
                    </View>
                    <Text style={[styles.stepLabel, formStep >= 2 && styles.activeStepLabel]}>Security</Text>
                </View>
            </View>
        );
    };

    const renderStepOne = () => {
        return (
            <View style={styles.stepContent}>
                <View style={styles.inputContainer}>
                    <Ionicons name="person-outline" size={20} color="#64748B" style={styles.inputIcon} />
                    <TextInput
                        placeholder="Full Name"
                        placeholderTextColor="#94A3B8"
                        style={styles.input}
                        value={fullName}
                        onChangeText={setFullName}
                        autoCapitalize="words"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Ionicons name="mail-outline" size={20} color="#64748B" style={styles.inputIcon} />
                    <TextInput
                        placeholder="Email Address"
                        placeholderTextColor="#94A3B8"
                        style={styles.input}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>

                <View style={styles.passwordStrength}>
                    <Text style={styles.passwordStrengthTitle}>Password Requirements:</Text>
                    <View style={styles.requirementItem}>
                        <Ionicons
                            name={password.length >= 6 ? "checkmark-circle" : "checkmark-circle-outline"}
                            size={16}
                            color={password.length >= 6 ? "#10B981" : "#94A3B8"}
                        />
                        <Text style={styles.requirementText}>At least 6 characters</Text>
                    </View>
                </View>
            </View>
        );
    };

    const renderStepTwo = () => {
        return (
            <View style={styles.stepContent}>
                <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed-outline" size={20} color="#64748B" style={styles.inputIcon} />
                    <TextInput
                        placeholder="Password"
                        placeholderTextColor="#94A3B8"
                        style={[styles.input, { paddingRight: 50 }]}
                        secureTextEntry={!showPassword}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity
                        style={styles.eyeIcon}
                        onPress={() => setShowPassword(!showPassword)}
                    >
                        <Ionicons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={22}
                            color="#64748B"
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed-outline" size={20} color="#64748B" style={styles.inputIcon} />
                    <TextInput
                        placeholder="Confirm Password"
                        placeholderTextColor="#94A3B8"
                        style={[styles.input, { paddingRight: 50 }]}
                        secureTextEntry={!showConfirmPassword}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                    />
                    <TouchableOpacity
                        style={styles.eyeIcon}
                        onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                        <Ionicons
                            name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={22}
                            color="#64748B"
                        />
                    </TouchableOpacity>
                </View>

                {password !== confirmPassword && confirmPassword.length > 0 && (
                    <View style={styles.errorContainer}>
                        <Ionicons name="alert-circle" size={18} color="#EF4444" />
                        <Text style={styles.errorText}>Passwords do not match</Text>
                    </View>
                )}

                <View style={styles.termsContainer}>
                    <TouchableOpacity style={styles.checkbox}>
                        <Ionicons name="checkmark" size={16} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.termsText}>
                        I agree to the <Text style={styles.termsLink}>Terms of Service</Text> and <Text style={styles.termsLink}>Privacy Policy</Text>
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ImageBackground
                source={{
                    uri: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2015&auto=format&fit=crop',
                }}
                style={styles.background}
                blurRadius={5}
            >
                <LinearGradient
                    colors={['rgba(124, 58, 237, 0.85)', 'rgba(139, 92, 246, 0.9)']}
                    style={styles.gradient}
                >
                    <KeyboardAvoidingView
                        style={styles.container}
                        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    >
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.header}>
                                <TouchableOpacity
                                    style={styles.backButton}
                                    onPress={() => formStep === 1 ? navigation.navigate('Login') : handlePreviousStep()}
                                >
                                    <Ionicons name="arrow-back" size={24} color="#fff" />
                                </TouchableOpacity>

                                <View style={styles.logoContainer}>
                                    <LinearGradient
                                        colors={['#8B5CF6', '#7C3AED']}
                                        style={styles.logo}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                    >
                                        <Ionicons name="person-add" size={32} color="#fff" />
                                    </LinearGradient>
                                </View>

                                <Text style={styles.title}>Join Our Community</Text>
                                <Text style={styles.subtitle}>Create your account in just 2 steps</Text>
                            </View>

                            <View style={styles.formContainer}>
                                {renderProgressSteps()}

                                {formStep === 1 ? renderStepOne() : renderStepTwo()}

                                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                                    <TouchableOpacity
                                        style={[styles.button, isLoading && styles.buttonDisabled]}
                                        onPress={handleNextStep}
                                        disabled={isLoading}
                                        activeOpacity={0.9}
                                    >
                                        <LinearGradient
                                            colors={formStep === 1 ? ['#8B5CF6', '#7C3AED'] : ['#10B981', '#059669']}
                                            style={styles.buttonGradient}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                        >
                                            {isLoading ? (
                                                <View style={styles.loadingContainer}>
                                                    <Ionicons name="sync" size={20} color="#fff" style={styles.loadingIcon} />
                                                    <Text style={styles.buttonText}>Creating Account...</Text>
                                                </View>
                                            ) : (
                                                <View style={styles.buttonContent}>
                                                    <Text style={styles.buttonText}>
                                                        {formStep === 1 ? 'Continue' : 'Create Account'}
                                                    </Text>
                                                    <Ionicons name={formStep === 1 ? "arrow-forward" : "checkmark-circle"} size={20} color="#fff" />
                                                </View>
                                            )}
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </Animated.View>

                                <View style={styles.dividerContainer}>
                                    <View style={styles.divider} />
                                    <Text style={styles.dividerText}>Or sign up with</Text>
                                    <View style={styles.divider} />
                                </View>

                                <View style={styles.socialContainer}>
                                    <TouchableOpacity style={styles.socialButton}>
                                        <Ionicons name="logo-google" size={24} color="#EA4335" />
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.socialButton}>
                                        <Ionicons name="logo-apple" size={24} color="#000" />
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.socialButton}>
                                        <Ionicons name="logo-facebook" size={24} color="#1877F2" />
                                    </TouchableOpacity>
                                </View>

                                <View style={styles.loginContainer}>
                                    <Text style={styles.loginText}>Already have an account? </Text>
                                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                        <LinearGradient
                                            colors={['#3B82F6', '#1D4ED8']}
                                            style={styles.loginLinkGradient}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                        >
                                            <Text style={styles.loginLink}>Login</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.footer}>
                                <Text style={styles.footerText}>
                                    By creating an account, you agree to our Terms & Conditions
                                </Text>
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </LinearGradient>
            </ImageBackground>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    background: {
        flex: 1,
    },
    gradient: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 20,
    },
    backButton: {
        position: 'absolute',
        left: 0,
        top: 0,
        padding: 8,
        zIndex: 10,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 20,
    },
    logoContainer: {
        marginBottom: 20,
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
    title: {
        fontSize: 36,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 8,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    subtitle: {
        fontSize: 16,
        color: '#E2E8F0',
        textAlign: 'center',
        fontWeight: '500',
    },
    formContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
    },
    progressStep: {
        alignItems: 'center',
    },
    stepCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E2E8F0',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    activeStepCircle: {
        backgroundColor: '#8B5CF6',
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    stepText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#94A3B8',
    },
    activeStepText: {
        color: '#fff',
    },
    stepLabel: {
        fontSize: 12,
        color: '#94A3B8',
        fontWeight: '600',
    },
    activeStepLabel: {
        color: '#8B5CF6',
    },
    progressLine: {
        width: 40,
        height: 2,
        backgroundColor: '#E2E8F0',
        marginHorizontal: 8,
    },
    activeProgressLine: {
        backgroundColor: '#8B5CF6',
    },
    stepContent: {
        marginBottom: 24,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        overflow: 'hidden',
    },
    inputIcon: {
        paddingHorizontal: 16,
    },
    input: {
        flex: 1,
        paddingVertical: 18,
        paddingHorizontal: 0,
        fontSize: 16,
        color: '#1E293B',
        fontWeight: '500',
    },
    eyeIcon: {
        position: 'absolute',
        right: 16,
        padding: 8,
    },
    passwordStrength: {
        backgroundColor: 'rgba(248, 250, 252, 0.8)',
        borderRadius: 12,
        padding: 16,
        marginTop: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    passwordStrengthTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#475569',
        marginBottom: 12,
    },
    requirementItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    requirementText: {
        fontSize: 14,
        color: '#64748B',
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FEF2F2',
        padding: 12,
        borderRadius: 12,
        marginTop: 8,
        gap: 8,
    },
    errorText: {
        color: '#DC2626',
        fontSize: 14,
        fontWeight: '500',
    },
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        gap: 12,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        backgroundColor: '#8B5CF6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    termsText: {
        flex: 1,
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
    },
    termsLink: {
        color: '#8B5CF6',
        fontWeight: '600',
    },
    button: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
        marginTop: 8,
    },
    buttonGradient: {
        paddingVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonDisabled: {
        opacity: 0.8,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    loadingIcon: {
        transform: [{ rotate: '0deg' }],
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: '#E2E8F0',
    },
    dividerText: {
        paddingHorizontal: 16,
        color: '#64748B',
        fontSize: 14,
        fontWeight: '600',
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 24,
    },
    socialButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
    loginText: {
        color: '#64748B',
        fontSize: 16,
        fontWeight: '500',
    },
    loginLinkGradient: {
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 12,
    },
    loginLink: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    footer: {
        marginTop: 32,
        marginBottom: 20,
        alignItems: 'center',
    },
    footerText: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        textAlign: 'center',
        fontWeight: '500',
    },
});