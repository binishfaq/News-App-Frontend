// screens/SplashScreen.js
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
  Easing,
  Image,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ onLoadingComplete }) {
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressWidth = useRef(new Animated.Value(0)).current;

  // Particle animations
  const particle1Anim = useRef(new Animated.Value(0)).current;
  const particle2Anim = useRef(new Animated.Value(0)).current;
  const particle3Anim = useRef(new Animated.Value(0)).current;
  const particle4Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start all animations
    startAnimations();

    // Start progress animation
    Animated.timing(progressWidth, {
      toValue: width * 0.7,
      duration: 2500,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    // Complete after 3 seconds
    const timer = setTimeout(() => {
      if (onLoadingComplete) onLoadingComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const startAnimations = () => {
    // Main fade in and scale animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.back(1.5),
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulsing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Rotating animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Particle animations
    Animated.stagger(200, [
      Animated.timing(particle1Anim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(particle2Anim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(particle3Anim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(particle4Anim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const particle1Interpolate = particle1Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -30],
  });

  const particle2Interpolate = particle2Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 30],
  });

  const particle3Interpolate = particle3Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const particle4Interpolate = particle4Anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0F172A" barStyle="light-content" />

      {/* Background gradient overlay */}
      <View style={styles.backgroundOverlay} />

      {/* Floating particles */}
      <Animated.View style={[
        styles.particle,
        styles.particle1,
        {
          opacity: particle1Anim,
          transform: [{ translateY: particle1Interpolate }],
        }
      ]} />
      <Animated.View style={[
        styles.particle,
        styles.particle2,
        {
          opacity: particle2Anim,
          transform: [{ translateY: particle2Interpolate }],
        }
      ]} />
      <Animated.View style={[
        styles.particle,
        styles.particle3,
        {
          opacity: particle3Anim,
          transform: [{ translateX: particle3Interpolate }],
        }
      ]} />
      <Animated.View style={[
        styles.particle,
        styles.particle4,
        {
          opacity: particle4Anim,
          transform: [{ translateX: particle4Interpolate }],
        }
      ]} />

      {/* Main content container */}
      <Animated.View style={[
        styles.contentContainer,
        {
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
            { translateY: slideUpAnim },
          ],
        }
      ]}>
        {/* Outer glow ring */}
        <Animated.View style={[
          styles.glowRing,
          {
            transform: [{ scale: pulseAnim }],
          }
        ]} />

        {/* Rotating outer circle */}
        <Animated.View style={[
          styles.outerCircle,
          {
            transform: [{ rotate: rotateInterpolate }],
          }
        ]}>
          <View style={styles.circleDot} />
          <View style={[styles.circleDot, styles.circleDot2]} />
          <View style={[styles.circleDot, styles.circleDot3]} />
        </Animated.View>

        {/* Main logo circle */}
        <Animated.View style={[
          styles.logoCircle,
          {
            transform: [{ scale: pulseAnim }],
          }
        ]}>
          <View style={styles.logoInnerCircle}>
            <Text style={styles.logoText}>NP</Text>
          </View>
        </Animated.View>

        {/* App name and tagline */}
        <View style={styles.textContainer}>
          <Text style={styles.appName}>NewsPulse</Text>
          <Text style={styles.tagline}>Your Gateway to Global News</Text>
          <Text style={styles.subTagline}>Real-time updates | Trusted sources | Personalized feed</Text>
        </View>

        {/* Progress bar container */}
        <View style={styles.progressContainer}>
          <Text style={styles.loadingText}>Initializing application...</Text>
          <View style={styles.progressBarBackground}>
            <Animated.View style={[
              styles.progressBarFill,
              { width: progressWidth },
            ]} />
          </View>
          <View style={styles.progressInfo}>
            <Text style={styles.progressText}>Loading modules</Text>
            <Text style={styles.progressPercent}>75%</Text>
          </View>
        </View>

        {/* Features list */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <View style={[styles.featureIcon, styles.featureIcon1]}>
              <Text style={styles.featureIconText}>⚡</Text>
            </View>
            <Text style={styles.featureText}>Lightning Fast</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={[styles.featureIcon, styles.featureIcon2]}>
              <Text style={styles.featureIconText}>🔒</Text>
            </View>
            <Text style={styles.featureText}>Secure</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={[styles.featureIcon, styles.featureIcon3]}>
              <Text style={styles.featureIconText}>📰</Text>
            </View>
            <Text style={styles.featureText}>Latest News</Text>
          </View>
        </View>
      </Animated.View>

      {/* Bottom loading dots */}
      <View style={styles.bottomContainer}>
        <View style={styles.loadingDotsContainer}>
          <Animated.View style={[
            styles.loadingDot,
            styles.loadingDot1,
            {
              opacity: pulseAnim.interpolate({
                inputRange: [1, 1.05],
                outputRange: [0.3, 1],
              }),
            }
          ]} />
          <Animated.View style={[
            styles.loadingDot,
            styles.loadingDot2,
            {
              opacity: pulseAnim.interpolate({
                inputRange: [1, 1.05],
                outputRange: [0.3, 1],
              }),
            }
          ]} />
          <Animated.View style={[
            styles.loadingDot,
            styles.loadingDot3,
            {
              opacity: pulseAnim.interpolate({
                inputRange: [1, 1.05],
                outputRange: [0.3, 1],
              }),
            }
          ]} />
        </View>

        {/* Version and copyright */}
        <View style={styles.infoContainer}>
          <Text style={styles.versionText}>Version 2.5.1</Text>
          <Text style={styles.copyrightText}>© 2024 NewsPulse Inc. All rights reserved.</Text>
          <Text style={styles.termsText}>Terms of Service | Privacy Policy</Text>
        </View>
      </View>

      {/* Decorative corner elements */}
      <View style={[styles.cornerElement, styles.cornerTopLeft]} />
      <View style={[styles.cornerElement, styles.cornerTopRight]} />
      <View style={[styles.cornerElement, styles.cornerBottomLeft]} />
      <View style={[styles.cornerElement, styles.cornerBottomRight]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
  },
  contentContainer: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 30,
  },
  glowRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    position: 'absolute',
    top: -30,
  },
  outerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: 'rgba(96, 165, 250, 0.3)',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#60A5FA',
    top: -5,
    left: '50%',
    marginLeft: -5,
  },
  circleDot2: {
    top: '50%',
    left: -5,
    marginTop: -5,
    marginLeft: 0,
  },
  circleDot3: {
    top: '50%',
    left: 'auto',
    right: -5,
    marginTop: -5,
  },
  logoCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#60A5FA',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
    marginBottom: 30,
  },
  logoInnerCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  appName: {
    fontSize: 44,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: 1.5,
    textShadowColor: 'rgba(96, 165, 250, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  tagline: {
    fontSize: 20,
    color: '#CBD5E1',
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subTagline: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
  progressContainer: {
    width: '100%',
    marginBottom: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#CBD5E1',
    marginBottom: 12,
    fontWeight: '500',
  },
  progressBarBackground: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#60A5FA',
    borderRadius: 3,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 14,
    color: '#94A3B8',
  },
  progressPercent: {
    fontSize: 14,
    color: '#60A5FA',
    fontWeight: '700',
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 40,
  },
  featureItem: {
    alignItems: 'center',
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureIcon1: {
    backgroundColor: 'rgba(96, 165, 250, 0.2)',
  },
  featureIcon2: {
    backgroundColor: 'rgba(96, 165, 250, 0.2)',
  },
  featureIcon3: {
    backgroundColor: 'rgba(96, 165, 250, 0.2)',
  },
  featureIconText: {
    fontSize: 24,
  },
  featureText: {
    fontSize: 12,
    color: '#CBD5E1',
    fontWeight: '500',
  },
  particle: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(96, 165, 250, 0.5)',
  },
  particle1: {
    top: height * 0.2,
    left: width * 0.2,
  },
  particle2: {
    top: height * 0.3,
    right: width * 0.2,
  },
  particle3: {
    bottom: height * 0.3,
    left: width * 0.15,
  },
  particle4: {
    bottom: height * 0.2,
    right: width * 0.15,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  loadingDotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  loadingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#60A5FA',
    marginHorizontal: 6,
  },
  loadingDot1: {},
  loadingDot2: {},
  loadingDot3: {},
  infoContainer: {
    alignItems: 'center',
  },
  versionText: {
    fontSize: 12,
    color: 'rgba(203, 213, 225, 0.6)',
    marginBottom: 4,
  },
  copyrightText: {
    fontSize: 11,
    color: 'rgba(203, 213, 225, 0.4)',
    marginBottom: 4,
  },
  termsText: {
    fontSize: 10,
    color: 'rgba(203, 213, 225, 0.3)',
  },
  cornerElement: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderColor: 'rgba(96, 165, 250, 0.1)',
  },
  cornerTopLeft: {
    top: 30,
    left: 30,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },
  cornerTopRight: {
    top: 30,
    right: 30,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  cornerBottomLeft: {
    bottom: 30,
    left: 30,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },
  cornerBottomRight: {
    bottom: 30,
    right: 30,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
});