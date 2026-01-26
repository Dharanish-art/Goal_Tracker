import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";

interface TimeGoalSetterProps {
  currentGoal: number;
  onGoalChange: (minutes: number) => void;
}

const QUICK_OPTIONS = [30, 60, 90, 120];

export function TimeGoalSetter({ currentGoal, onGoalChange }: TimeGoalSetterProps) {
  const handleQuickOption = (minutes: number) => {
    Haptics.selectionAsync();
    onGoalChange(minutes);
  };

  const handleIncrement = () => {
    Haptics.selectionAsync();
    onGoalChange(Math.min(currentGoal + 15, 480));
  };

  const handleDecrement = () => {
    Haptics.selectionAsync();
    onGoalChange(Math.max(currentGoal - 15, 15));
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) {
      return `${hours}h ${mins}m`;
    } else if (hours > 0) {
      return `${hours}h`;
    }
    return `${mins}m`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Feather name="clock" size={18} color={AppColors.primary} />
          <ThemedText style={styles.title}>Daily Goal</ThemedText>
        </View>
        <View style={styles.currentGoal}>
          <Pressable
            style={styles.adjustButton}
            onPress={handleDecrement}
            testID="button-decrement-goal"
          >
            <Feather name="minus" size={16} color={AppColors.primary} />
          </Pressable>
          <ThemedText style={styles.goalText}>{formatTime(currentGoal)}</ThemedText>
          <Pressable
            style={styles.adjustButton}
            onPress={handleIncrement}
            testID="button-increment-goal"
          >
            <Feather name="plus" size={16} color={AppColors.primary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.quickOptions}>
        {QUICK_OPTIONS.map((minutes) => (
          <Pressable
            key={minutes}
            style={[
              styles.quickOption,
              currentGoal === minutes && styles.quickOptionActive,
            ]}
            onPress={() => handleQuickOption(minutes)}
            testID={`quick-goal-${minutes}`}
          >
            <ThemedText
              style={[
                styles.quickOptionText,
                currentGoal === minutes && styles.quickOptionTextActive,
              ]}
            >
              {formatTime(minutes)}
            </ThemedText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.white,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  currentGoal: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: AppColors.surface,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  adjustButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.full,
    backgroundColor: AppColors.primary + "15",
  },
  goalText: {
    fontSize: 16,
    fontWeight: "700",
    color: AppColors.primary,
    minWidth: 50,
    textAlign: "center",
  },
  quickOptions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  quickOption: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: "center",
    backgroundColor: AppColors.surface,
    borderRadius: BorderRadius.xs,
  },
  quickOptionActive: {
    backgroundColor: AppColors.primary,
  },
  quickOptionText: {
    fontSize: 13,
    fontWeight: "500",
    color: AppColors.textSecondary,
  },
  quickOptionTextActive: {
    color: AppColors.white,
  },
});
