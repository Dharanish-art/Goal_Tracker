import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import type { Activity } from "@/lib/storage";

interface ActivityCardProps {
  activity: Activity;
  onPress?: () => void;
  onDelete?: () => void;
}

export function ActivityCard({ activity, onPress, onDelete }: ActivityCardProps) {
  const handleDelete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    onDelete?.();
  };

  const formattedDate = new Date(activity.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      testID={`activity-card-${activity.id}`}
    >
      <View style={styles.header}>
        <View style={styles.dateBadge}>
          <ThemedText style={styles.dateText}>{formattedDate}</ThemedText>
        </View>
        {onDelete ? (
          <Pressable
            onPress={handleDelete}
            style={styles.deleteButton}
            hitSlop={8}
            testID={`delete-activity-${activity.id}`}
          >
            <Feather name="trash-2" size={18} color={AppColors.textSecondary} />
          </Pressable>
        ) : null}
      </View>

      <ThemedText style={styles.topic}>{activity.topic}</ThemedText>

      <View style={styles.tags}>
        <View
          style={[
            styles.tag,
            {
              backgroundColor:
                activity.completionStatus === "full"
                  ? AppColors.success + "20"
                  : AppColors.warning + "20",
            },
          ]}
        >
          <View
            style={[
              styles.tagDot,
              {
                backgroundColor:
                  activity.completionStatus === "full"
                    ? AppColors.success
                    : AppColors.warning,
              },
            ]}
          />
          <ThemedText
            style={[
              styles.tagText,
              {
                color:
                  activity.completionStatus === "full"
                    ? AppColors.success
                    : AppColors.warning,
              },
            ]}
          >
            {activity.completionStatus === "full" ? "Full" : "Partial"}
          </ThemedText>
        </View>

        <View
          style={[
            styles.tag,
            {
              backgroundColor: activity.testTaken
                ? AppColors.primary + "20"
                : AppColors.textSecondary + "15",
            },
          ]}
        >
          <Feather
            name={activity.testTaken ? "check-circle" : "x-circle"}
            size={12}
            color={
              activity.testTaken ? AppColors.primary : AppColors.textSecondary
            }
          />
          <ThemedText
            style={[
              styles.tagText,
              {
                color: activity.testTaken
                  ? AppColors.primary
                  : AppColors.textSecondary,
              },
            ]}
          >
            {activity.testTaken ? "Test Taken" : "No Test"}
          </ThemedText>
        </View>

        {activity.testTaken && activity.score !== undefined ? (
          <View
            style={[styles.tag, { backgroundColor: AppColors.secondary + "20" }]}
          >
            <Feather name="award" size={12} color={AppColors.secondary} />
            <ThemedText style={[styles.tagText, { color: AppColors.secondary }]}>
              {activity.score}%
            </ThemedText>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.white,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  dateBadge: {
    backgroundColor: AppColors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  dateText: {
    fontSize: 12,
    color: AppColors.textSecondary,
    fontWeight: "500",
  },
  deleteButton: {
    padding: Spacing.xs,
  },
  topic: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  tagDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  tagText: {
    fontSize: 12,
    fontWeight: "500",
  },
});
