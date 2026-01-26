import React, { useState, useEffect, useCallback } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  Pressable,
  Alert,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { Button } from "@/components/Button";
import { ToggleButton } from "@/components/ToggleButton";
import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import {
  getActivities,
  saveActivity,
  generateId,
  formatDate,
  type Activity,
} from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type AddActivityRouteProp = RouteProp<RootStackParamList, "AddActivity">;

export default function AddActivityScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<AddActivityRouteProp>();

  const { category, activityId } = route.params;
  const isEditing = !!activityId;

  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [topic, setTopic] = useState("");
  const [completionStatus, setCompletionStatus] = useState<"full" | "partial">("full");
  const [testTaken, setTestTaken] = useState(false);
  const [score, setScore] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadActivity();
    }
  }, [activityId]);

  const loadActivity = async () => {
    const activities = await getActivities();
    const activity = activities.find((a) => a.id === activityId);
    if (activity) {
      setDate(new Date(activity.date));
      setTopic(activity.topic);
      setCompletionStatus(activity.completionStatus);
      setTestTaken(activity.testTaken);
      if (activity.score !== undefined) {
        setScore(activity.score.toString());
      }
    }
  };

  const getCategoryTitle = () => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const getCategoryColor = () => {
    const colors: Record<Activity["category"], string> = {
      aptitude: AppColors.aptitude,
      coding: AppColors.coding,
      projects: AppColors.projects,
      others: AppColors.others,
    };
    return colors[category];
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleSave = async () => {
    if (!topic.trim()) {
      Alert.alert("Missing Topic", "Please enter a topic for this activity.");
      return;
    }

    setIsSaving(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    try {
      const activity: Activity = {
        id: activityId || generateId(),
        category,
        date: formatDate(date),
        topic: topic.trim(),
        completionStatus,
        testTaken,
        score: testTaken && score ? parseInt(score, 10) : undefined,
        createdAt: activityId ? new Date().toISOString() : new Date().toISOString(),
      };

      await saveActivity(activity);
      navigation.goBack();
    } catch (error) {
      console.error("Error saving activity:", error);
      Alert.alert("Error", "Failed to save activity. Please try again.");
      setIsSaving(false);
    }
  };

  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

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
      <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor() + "20" }]}>
        <View style={[styles.categoryDot, { backgroundColor: getCategoryColor() }]} />
        <ThemedText style={[styles.categoryText, { color: getCategoryColor() }]}>
          {getCategoryTitle()}
        </ThemedText>
      </View>

      <View style={styles.formSection}>
        <ThemedText style={styles.label}>Date</ThemedText>
        <Pressable
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
          testID="button-select-date"
        >
          <Feather name="calendar" size={18} color={AppColors.primary} />
          <ThemedText style={styles.dateText}>{formattedDate}</ThemedText>
          <Feather name="chevron-down" size={18} color={AppColors.textSecondary} />
        </Pressable>

        {showDatePicker ? (
          <View style={styles.datePickerContainer}>
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
            {Platform.OS === "ios" ? (
              <Pressable
                style={styles.datePickerDone}
                onPress={() => setShowDatePicker(false)}
              >
                <ThemedText style={styles.datePickerDoneText}>Done</ThemedText>
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </View>

      <View style={styles.formSection}>
        <ThemedText style={styles.label}>Topic Covered</ThemedText>
        <TextInput
          style={styles.input}
          value={topic}
          onChangeText={setTopic}
          placeholder="e.g., Sorting algorithms, React hooks..."
          placeholderTextColor={AppColors.textSecondary}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          testID="input-topic"
        />
      </View>

      <View style={styles.formSection}>
        <ThemedText style={styles.label}>Completion Status</ThemedText>
        <ToggleButton
          options={["Full", "Partial"]}
          selected={completionStatus === "full" ? "Full" : "Partial"}
          onSelect={(option) =>
            setCompletionStatus(option === "Full" ? "full" : "partial")
          }
          colors={[AppColors.success, AppColors.warning]}
        />
      </View>

      <View style={styles.formSection}>
        <ThemedText style={styles.label}>Test Taken?</ThemedText>
        <ToggleButton
          options={["Yes", "No"]}
          selected={testTaken ? "Yes" : "No"}
          onSelect={(option) => setTestTaken(option === "Yes")}
          colors={[AppColors.primary, AppColors.textSecondary]}
        />
      </View>

      {testTaken ? (
        <View style={styles.formSection}>
          <ThemedText style={styles.label}>Score (%)</ThemedText>
          <TextInput
            style={styles.input}
            value={score}
            onChangeText={(text) => {
              const num = text.replace(/[^0-9]/g, "");
              if (num === "" || (parseInt(num, 10) >= 0 && parseInt(num, 10) <= 100)) {
                setScore(num);
              }
            }}
            placeholder="Enter your score (0-100)"
            placeholderTextColor={AppColors.textSecondary}
            keyboardType="numeric"
            maxLength={3}
            testID="input-score"
          />
        </View>
      ) : null}

      <View style={styles.buttonContainer}>
        <Button
          onPress={handleSave}
          disabled={isSaving || !topic.trim()}
          style={[styles.saveButton, { backgroundColor: getCategoryColor() }]}
        >
          {isSaving ? "Saving..." : isEditing ? "Update Activity" : "Save Activity"}
        </Button>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.xl,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
  },
  formSection: {
    marginBottom: Spacing.xl,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: AppColors.textPrimary,
    marginBottom: Spacing.sm,
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: AppColors.surface,
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  dateText: {
    flex: 1,
    fontSize: 15,
    color: AppColors.textPrimary,
  },
  datePickerContainer: {
    marginTop: Spacing.sm,
    backgroundColor: AppColors.surface,
    borderRadius: BorderRadius.xs,
    overflow: "hidden",
  },
  datePickerDone: {
    alignItems: "center",
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: AppColors.border,
  },
  datePickerDoneText: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.primary,
  },
  input: {
    backgroundColor: AppColors.surface,
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    fontSize: 15,
    color: AppColors.textPrimary,
    borderWidth: 1,
    borderColor: AppColors.border,
    minHeight: 48,
  },
  buttonContainer: {
    marginTop: Spacing.lg,
  },
  saveButton: {
    width: "100%",
  },
});
