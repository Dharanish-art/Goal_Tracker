import React from "react";
import { StyleSheet, View } from "react-native";
import { Calendar, DateData } from "react-native-calendars";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";

interface CalendarWidgetProps {
  markedDates: Record<string, { dots: { key: string; color: string }[] }>;
  onDayPress?: (date: DateData) => void;
  selectedDate?: string;
}

export function CalendarWidget({
  markedDates,
  onDayPress,
  selectedDate,
}: CalendarWidgetProps) {
  const today = new Date().toISOString().split("T")[0];

  const processedMarkedDates = {
    ...Object.fromEntries(
      Object.entries(markedDates).map(([date, value]) => [
        date,
        {
          ...value,
          marked: true,
          dots: value.dots,
        },
      ])
    ),
    [today]: {
      ...(markedDates[today] || {}),
      today: true,
      marked: markedDates[today]?.dots?.length > 0,
      dots: markedDates[today]?.dots || [],
    },
    ...(selectedDate
      ? {
          [selectedDate]: {
            ...(markedDates[selectedDate] || {}),
            selected: true,
            selectedColor: AppColors.primary,
            dots: markedDates[selectedDate]?.dots || [],
          },
        }
      : {}),
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Activity Calendar</ThemedText>
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: AppColors.aptitude }]} />
            <ThemedText style={styles.legendText}>Aptitude</ThemedText>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: AppColors.coding }]} />
            <ThemedText style={styles.legendText}>Coding</ThemedText>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: AppColors.projects }]} />
            <ThemedText style={styles.legendText}>Projects</ThemedText>
          </View>
        </View>
      </View>
      <Calendar
        markingType="multi-dot"
        markedDates={processedMarkedDates}
        onDayPress={onDayPress}
        theme={{
          backgroundColor: AppColors.white,
          calendarBackground: AppColors.white,
          textSectionTitleColor: AppColors.textSecondary,
          selectedDayBackgroundColor: AppColors.primary,
          selectedDayTextColor: AppColors.white,
          todayTextColor: AppColors.primary,
          todayBackgroundColor: AppColors.primary + "15",
          dayTextColor: AppColors.textPrimary,
          textDisabledColor: AppColors.textSecondary + "50",
          arrowColor: AppColors.primary,
          monthTextColor: AppColors.textPrimary,
          textMonthFontWeight: "600",
          textDayFontSize: 14,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 12,
          textDayFontWeight: "500",
          textDayHeaderFontWeight: "500",
        }}
        style={styles.calendar}
      />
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
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.textPrimary,
    marginBottom: Spacing.sm,
  },
  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    color: AppColors.textSecondary,
  },
  calendar: {
    borderRadius: BorderRadius.xs,
  },
});
