import React, { useState, useEffect, useCallback } from "react";
import {
  StyleSheet,
  View,
  Image,
  Pressable,
  Alert,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as Haptics from "expo-haptics";
import Constants from "expo-constants";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import {
  getUserProfile,
  saveUserProfile,
  type UserProfile,
} from "@/lib/storage";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    try {
      const data = await getUserProfile();
      setProfile(data);
    } catch (error) {
      console.error("Error loading profile:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permission Required",
        "Please allow access to your photo library to set a profile picture."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0] && profile) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const updatedProfile = {
        ...profile,
        profilePicture: result.assets[0].uri,
      };
      await saveUserProfile(updatedProfile);
      setProfile(updatedProfile);
    }
  };

  const appVersion = Constants.expoConfig?.version || "1.0.0";

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: headerHeight }]}>
        <ThemedText style={styles.loadingText}>Loading...</ThemedText>
      </View>
    );
  }

  return (
    <KeyboardAwareScrollViewCompat
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.avatarSection}>
        <Pressable
          style={styles.avatarWrapper}
          onPress={handlePickImage}
          testID="button-change-avatar"
        >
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
          <View style={styles.editBadge}>
            <Feather name="camera" size={14} color={AppColors.white} />
          </View>
        </Pressable>
        <ThemedText style={styles.changePhotoText}>
          Tap to change photo
        </ThemedText>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoLabel}>
              <Feather name="user" size={18} color={AppColors.primary} />
              <ThemedText style={styles.infoLabelText}>Name</ThemedText>
            </View>
            <ThemedText style={styles.infoValue}>
              {profile?.username || "Not set"}
            </ThemedText>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLabel}>
              <Feather name="smile" size={18} color={AppColors.primary} />
              <ThemedText style={styles.infoLabelText}>Nickname</ThemedText>
            </View>
            <ThemedText style={styles.infoValue}>
              {profile?.nickname || "Not set"}
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.appInfoSection}>
        <View style={styles.appInfoCard}>
          <View style={styles.appInfoRow}>
            <View style={styles.appInfoLeft}>
              <Image
                source={require("../../assets/images/icon.png")}
                style={styles.appIcon}
              />
              <View>
                <ThemedText style={styles.appName}>Goal Tracker</ThemedText>
                <ThemedText style={styles.appTagline}>
                  Track your learning journey
                </ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.versionRow}>
            <ThemedText style={styles.versionLabel}>Version</ThemedText>
            <ThemedText style={styles.versionValue}>{appVersion}</ThemedText>
          </View>
        </View>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: AppColors.background,
  },
  loadingText: {
    fontSize: 16,
    color: AppColors.textSecondary,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: AppColors.primary + "30",
  },
  editBadge: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: AppColors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: AppColors.background,
  },
  changePhotoText: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginTop: Spacing.md,
  },
  infoSection: {
    marginBottom: Spacing.xl,
  },
  infoCard: {
    backgroundColor: AppColors.white,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  infoLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  infoLabelText: {
    fontSize: 15,
    color: AppColors.textSecondary,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.border,
    marginVertical: Spacing.sm,
  },
  appInfoSection: {
    marginBottom: Spacing.xl,
  },
  appInfoCard: {
    backgroundColor: AppColors.white,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  appInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  appInfoLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  appIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  appName: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  appTagline: {
    fontSize: 13,
    color: AppColors.textSecondary,
    marginTop: 2,
  },
  versionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  versionLabel: {
    fontSize: 15,
    color: AppColors.textSecondary,
  },
  versionValue: {
    fontSize: 15,
    fontWeight: "500",
    color: AppColors.textPrimary,
  },
});
