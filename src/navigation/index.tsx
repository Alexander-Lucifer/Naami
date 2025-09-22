import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import SplashScreen from '../screens/SplashScreen';
import AuthScreen from '../screens/auth/AuthScreen';
import HomeScreen from '../screens/home/HomeScreen';
import AddTripScreen from '../screens/trips/AddTripScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import LiveMapScreen from '../screens/map/LiveMapScreen';
import { colors } from '../theme';

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
  AddTrip: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#EAF6F3',
        tabBarStyle: {
          backgroundColor: colors.tab,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: 64,
        },
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, string> = {
            Home: 'home',
            Trips: 'map',
            Bookings: 'list',
            Map: 'navigate',
            Profile: 'person',
          };
          const name = map[route.name] || 'ellipse';
          return <Icon name={name} color={color} size={size} />;
        },
        tabBarLabelStyle: { fontWeight: '600' },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Trips" component={AddTripScreen} options={{ title: 'Trips' }} />
      <Tab.Screen name="Bookings" component={HomeScreen} />
      <Tab.Screen name="Map" component={LiveMapScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.background },
};

export default function RootNavigation() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="AddTrip" component={AddTripScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
