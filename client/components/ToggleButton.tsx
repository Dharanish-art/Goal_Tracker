import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";

interface ToggleButtonProps {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
  colors?: string[];
}

export function ToggleButton({
  options,
  selected,
  onSelect,
  colors,
}: ToggleButtonProps) {
  const handlePress = (option: string) => {
    Haptics.selectionAsync();
    onSelect(option);
  };

  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isSelected = selected === option;
        const activeColor = colors?.[index] || AppColors.primary;

        return (
          <Pressable
            key={option}
            style={[
              styles.option,
              isSelected && { backgroundColor: activeColor },
            ]}
            onPress={() => handlePress(option)}
            testID={`toggle-${option.toLowerCase()}`}
          >
            <ThemedText
              style={[
                styles.optionText,
                isSelected && styles.selectedText,
              ]}
            >
              {option}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: AppColors.surface,
    borderRadius: BorderRadius.full,
    padding: Spacing.xs,
  },
  option: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  optionText: {
    fontSize: 14,
    fontWeight: "500",
    color: AppColors.textSecondary,
  },
  selectedText: {
    color: AppColors.white,
    fontWeight: "600",
  },
});
