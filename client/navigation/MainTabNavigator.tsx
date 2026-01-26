import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import HomeStackNavigator from "@/navigation/HomeStackNavigator";
import AptitudeScreen from "@/screens/AptitudeScreen";
import CodingScreen from "@/screens/CodingScreen";
import ProjectsScreen from "@/screens/ProjectsScreen";
import OthersScreen from "@/screens/OthersScreen";
import { useTheme } from "@/hooks/useTheme";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { AppColors } from "@/constants/theme";

export type MainTabParamList = {
  HomeTab: undefined;
  AptitudeTab: undefined;
  CodingTab: undefined;
  ProjectsTab: undefined;
  OthersTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

function TabBarBackground() {
  return Platform.OS === "ios" ? (
    <BlurView intensity={100} tint="light" style={StyleSheet.absoluteFill} />
  ) : (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: AppColors.white }]} />
  );
}

export default function MainTabNavigator() {
  const { theme, isDark } = useTheme();
  const screenOptions = useScreenOptions();

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        tabBarActiveTintColor: AppColors.primary,
        tabBarInactiveTintColor: AppColors.textSecondary,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: Platform.select({
            ios: "transparent",
            android: AppColors.white,
          }),
          borderTopWidth: 0,
          elevation: 0,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
        },
        tabBarBackground: TabBarBackground,
        headerShown: false,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AptitudeTab"
        component={AptitudeScreen}
        options={{
          title: "Aptitude",
          headerShown: true,
          headerTitle: "Aptitude",
          headerTransparent: true,
          headerBlurEffect: isDark ? "dark" : "light",
          headerTintColor: theme.text,
          tabBarIcon: ({ color, size }) => (
            <Feather name="book" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="CodingTab"
        component={CodingScreen}
        options={{
          title: "Coding",
          headerShown: true,
          headerTitle: "Coding",
          headerTransparent: true,
          headerBlurEffect: isDark ? "dark" : "light",
          headerTintColor: theme.text,
          tabBarIcon: ({ color, size }) => (
            <Feather name="code" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProjectsTab"
        component={ProjectsScreen}
        options={{
          title: "Projects",
          headerShown: true,
          headerTitle: "Projects",
          headerTransparent: true,
          headerBlurEffect: isDark ? "dark" : "light",
          headerTintColor: theme.text,
          tabBarIcon: ({ color, size }) => (
            <Feather name="layers" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="OthersTab"
        component={OthersScreen}
        options={{
          title: "Others",
          headerShown: true,
          headerTitle: "Others",
          headerTransparent: true,
          headerBlurEffect: isDark ? "dark" : "light",
          headerTintColor: theme.text,
          tabBarIcon: ({ color, size }) => (
            <Feather name="grid" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
