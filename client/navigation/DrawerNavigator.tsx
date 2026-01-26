import React from "react";
import {
  View,
  StyleSheet,
  Image,
  Pressable,
  Alert,
} from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { useNavigation, CommonActions } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import HomeScreen from "@/screens/HomeScreen";
import AptitudeScreen from "@/screens/AptitudeScreen";
import CodingScreen from "@/screens/CodingScreen";
import ProjectsScreen from "@/screens/ProjectsScreen";
import OthersScreen from "@/screens/OthersScreen";
import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import {
  setOnboardingStatus,
  getUserProfile,
  type UserProfile,
} from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

export type DrawerParamList = {
  Home: undefined;
  Aptitude: undefined;
  Coding: undefined;
  Projects: undefined;
  Others: undefined;
};

const Drawer = createDrawerNavigator<DrawerParamList>();

interface DrawerItemProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  isActive: boolean;
  color?: string;
  onPress: () => void;
}

function DrawerItem({ icon, label, isActive, color, onPress }: DrawerItemProps) {
  const activeColor = color || AppColors.primary;

  return (
    <Pressable
      style={[
        styles.drawerItem,
        isActive && { backgroundColor: activeColor + "15" },
      ]}
      onPress={onPress}
    >
      <Feather
        name={icon}
        size={22}
        color={isActive ? activeColor : AppColors.textSecondary}
      />
      <ThemedText
        style={[
          styles.drawerItemText,
          isActive && { color: activeColor, fontWeight: "600" },
        ]}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const currentRoute = props.state.routeNames[props.state.index];

  React.useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const data = await getUserProfile();
    setProfile(data);
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout? Your data will remain saved.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            await setOnboardingStatus(false);
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: "Onboarding" }],
              })
            );
          },
        },
      ]
    );
  };

  const handleProfilePress = () => {
    props.navigation.closeDrawer();
    navigation.navigate("Profile");
  };

  const menuItems: { name: keyof DrawerParamList; icon: keyof typeof Feather.glyphMap; label: string; color: string }[] = [
    { name: "Home", icon: "home", label: "Home", color: AppColors.primary },
    { name: "Aptitude", icon: "book", label: "Aptitude", color: AppColors.aptitude },
    { name: "Coding", icon: "code", label: "Coding", color: AppColors.coding },
    { name: "Projects", icon: "layers", label: "Projects", color: AppColors.projects },
    { name: "Others", icon: "grid", label: "Others", color: AppColors.others },
  ];

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[
        styles.drawerContent,
        { paddingTop: insets.top + Spacing.lg },
      ]}
    >
      <Pressable style={styles.profileSection} onPress={handleProfilePress}>
        <View style={styles.avatarContainer}>
          {profile?.profilePicture ? (
            <Image
              source={{ uri: profile.profilePicture }}
              style={styles.avatar}
            />
          ) : (
            <Image
              source={require("../../assets/images/default-avatar.png")}
              style={styles.avatar}
            />
          )}
        </View>
        <View style={styles.profileInfo}>
          <ThemedText style={styles.profileName}>
            {profile?.username || "User"}
          </ThemedText>
          <ThemedText style={styles.profileNickname}>
            {profile?.nickname || "Welcome!"}
          </ThemedText>
        </View>
        <Feather name="chevron-right" size={20} color={AppColors.textSecondary} />
      </Pressable>

      <View style={styles.divider} />

      <View style={styles.menuSection}>
        {menuItems.map((item) => (
          <DrawerItem
            key={item.name}
            icon={item.icon}
            label={item.label}
            color={item.color}
            isActive={currentRoute === item.name}
            onPress={() => {
              Haptics.selectionAsync();
              props.navigation.navigate(item.name);
            }}
          />
        ))}
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.divider} />
        <DrawerItem
          icon="log-out"
          label="Logout"
          isActive={false}
          onPress={handleLogout}
        />
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        headerTransparent: true,
        headerTintColor: AppColors.textPrimary,
        headerTitleStyle: {
          color: AppColors.textPrimary,
          fontWeight: "600",
        },
        headerStyle: {
          backgroundColor: "transparent",
        },
        drawerType: "front",
        drawerStyle: {
          width: 280,
          backgroundColor: AppColors.white,
        },
        swipeEnabled: true,
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerTitle: "Goal Tracker",
        }}
      />
      <Drawer.Screen
        name="Aptitude"
        component={AptitudeScreen}
        options={{
          headerTitle: "Aptitude",
        }}
      />
      <Drawer.Screen
        name="Coding"
        component={CodingScreen}
        options={{
          headerTitle: "Coding",
        }}
      />
      <Drawer.Screen
        name="Projects"
        component={ProjectsScreen}
        options={{
          headerTitle: "Projects",
        }}
      />
      <Drawer.Screen
        name="Others"
        component={OthersScreen}
        options={{
          headerTitle: "Others",
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.sm,
  },
  avatarContainer: {
    marginRight: Spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: AppColors.primary + "30",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 17,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  profileNickname: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.border,
    marginVertical: Spacing.md,
  },
  menuSection: {
    flex: 1,
    gap: Spacing.xs,
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.xs,
  },
  drawerItemText: {
    fontSize: 16,
    color: AppColors.textSecondary,
  },
  bottomSection: {
    marginBottom: Spacing.xl,
  },
});
