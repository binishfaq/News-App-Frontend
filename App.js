import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator } from 'react-native';

// Screens
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import BookmarksScreen from './screens/BookmarksScreen';
import ProfileScreen from './screens/ProfileScreen';
import ArticleDetailScreen from './screens/ArticleDetailScreen';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Context
import { UserProvider } from './context/UserContext';
import { BookmarkProvider } from './context/BookmarkContext';

// ----- TAB NAVIGATION -----
const Tab = createBottomTabNavigator();

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Home': iconName = focused ? 'home' : 'home-outline'; break;
            case 'Search': iconName = focused ? 'search' : 'search-outline'; break;
            case 'Bookmarks': iconName = focused ? 'bookmark' : 'bookmark-outline'; break;
            case 'Profile': iconName = focused ? 'person' : 'person-outline'; break;
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          backgroundColor: '#fff',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Bookmarks" component={BookmarksScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ----- STACK NAVIGATION -----
const Stack = createStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  // Check for existing user session on app start
  useEffect(() => {
    // Simulate checking for existing authentication
    // In a real app, you would check AsyncStorage or your auth provider
    const checkAuthStatus = async () => {
      try {
        // Simulate network/database check
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // For demo purposes, always start at login screen
        // In production, you might check for a valid token here
        setUserLoggedIn(false);
      } catch (error) {
        console.log('Auth check error:', error);
        setUserLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // Handler for splash screen completion
  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  // Triggered after login
  const handleLoginSuccess = () => {
    setUserLoggedIn(true);
  };

  // Handler for logout
  const handleLogout = () => {
    setUserLoggedIn(false);
    // Clear any stored tokens/session data here
  };

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onLoadingComplete={handleSplashComplete} />;
  }

  // Show loading indicator while checking auth status
  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0F172A', justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar style="light" />
        <ActivityIndicator size="large" color="#60A5FA" />
      </View>
    );
  }

  return (
    <UserProvider>
      <BookmarkProvider>
        <NavigationContainer>
          <StatusBar style={userLoggedIn ? "dark" : "light"} />
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {userLoggedIn ? (
              // Authenticated flow
              <>
                <Stack.Screen name="HomeTabs" component={HomeTabs} />
                <Stack.Screen 
                  name="ArticleDetail" 
                  component={ArticleDetailScreen} 
                  options={{
                    headerShown: true,
                    headerStyle: { backgroundColor: '#fff' },
                    headerTintColor: '#2563EB',
                    headerTitleStyle: { fontWeight: '600' },
                    headerBackTitle: 'Back',
                  }}
                />
              </>
            ) : (
              // Unauthenticated flow
              <>
                <Stack.Screen name="Login">
                  {(props) => (
                    <LoginScreen 
                      {...props} 
                      onLoginSuccess={handleLoginSuccess} 
                    />
                  )}
                </Stack.Screen>
                <Stack.Screen name="Signup">
                  {(props) => (
                    <SignupScreen 
                      {...props} 
                      onLoginSuccess={handleLoginSuccess} 
                    />
                  )}
                </Stack.Screen>
                {/* Allow access to ArticleDetail from shared links even when logged out */}
                <Stack.Screen 
                  name="ArticleDetail" 
                  component={ArticleDetailScreen} 
                  options={{
                    headerShown: true,
                    headerStyle: { backgroundColor: '#fff' },
                    headerTintColor: '#2563EB',
                    headerTitleStyle: { fontWeight: '600' },
                    headerBackTitle: 'Back',
                  }}
                />
              </>
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </BookmarkProvider>
    </UserProvider>
  );
}