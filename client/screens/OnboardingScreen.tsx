import React, { useState } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import {
  saveUserProfile,
  setOnboardingStatus,
} from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

interface OnboardingScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, "Onboarding">;
}

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState("");
  const [nickname, setNickname] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isValid = username.trim().length >= 2 && nickname.trim().length >= 2;

  const handleGetStarted = async () => {
    if (!isValid) return;

    setIsLoading(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    try {
      await saveUserProfile({
        username: username.trim(),
        nickname: nickname.trim(),
      });
      await setOnboardingStatus(true);
      navigation.replace("Main");
    } catch (error) {
      console.error("Error saving profile:", error);
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          paddingTop: insets.top + Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
        },
      ]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.content}>
        <Image
          source={require("../../assets/images/onboarding-welcome.png")}
          style={styles.illustration}
          resizeMode="contain"
        />

        <ThemedText style={styles.title}>Welcome to Goal Tracker</ThemedText>
        <ThemedText style={styles.subtitle}>
          Track your learning journey across aptitude, coding, projects, and more
        </ThemedText>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Your Name</ThemedText>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder="Enter your full name"
              placeholderTextColor={AppColors.textSecondary}
              autoCapitalize="words"
              autoCorrect={false}
              testID="input-username"
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={styles.label}>Nickname</ThemedText>
            <TextInput
              style={styles.input}
              value={nickname}
              onChangeText={setNickname}
              placeholder="What should we call you?"
              placeholderTextColor={AppColors.textSecondary}
              autoCapitalize="words"
              autoCorrect={false}
              testID="input-nickname"
            />
          </View>
        </View>

        <Button
          onPress={handleGetStarted}
          disabled={!isValid || isLoading}
          style={styles.button}
        >
          {isLoading ? "Setting up..." : "Get Started"}
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  illustration: {
    width: 200,
    height: 200,
    marginBottom: Spacing["2xl"],
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: AppColors.textPrimary,
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 15,
    color: AppColors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: Spacing["3xl"],
    paddingHorizontal: Spacing.lg,
  },
  form: {
    width: "100%",
    gap: Spacing.lg,
    marginBottom: Spacing["2xl"],
  },
  inputGroup: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  input: {
    height: Spacing.inputHeight,
    backgroundColor: AppColors.surface,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    fontSize: 16,
    color: AppColors.textPrimary,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  button: {
    width: "100%",
    backgroundColor: AppColors.primary,
  },
});
