import React, { useState, useCallback } from "react";
import {
  StyleSheet,
  View,
  TextInput,
  Pressable,
  FlatList,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  FadeIn,
  FadeOut,
  Layout,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import type { Todo } from "@/lib/storage";

interface TodoListProps {
  todos: Todo[];
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

export function TodoList({
  todos,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
}: TodoListProps) {
  const [newTodoText, setNewTodoText] = useState("");
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAddTodo = useCallback(() => {
    if (newTodoText.trim()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onAddTodo(newTodoText.trim());
      setNewTodoText("");
    }
  }, [newTodoText, onAddTodo]);

  const handleToggle = useCallback(
    (id: string) => {
      Haptics.selectionAsync();
      onToggleTodo(id);
    },
    [onToggleTodo]
  );

  const handleDelete = useCallback(
    (id: string) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      onDeleteTodo(id);
    },
    [onDeleteTodo]
  );

  const completedCount = todos.filter((t) => t.completed).length;

  const renderTodo = ({ item }: { item: Todo }) => (
    <Animated.View
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(200)}
      layout={Layout.springify()}
      style={styles.todoItem}
    >
      <Pressable
        style={styles.checkbox}
        onPress={() => handleToggle(item.id)}
        testID={`toggle-todo-${item.id}`}
      >
        {item.completed ? (
          <View style={styles.checkedBox}>
            <Feather name="check" size={14} color={AppColors.white} />
          </View>
        ) : (
          <View style={styles.uncheckedBox} />
        )}
      </Pressable>

      <ThemedText
        style={[styles.todoText, item.completed && styles.completedText]}
        numberOfLines={2}
      >
        {item.text}
      </ThemedText>

      <Pressable
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id)}
        hitSlop={8}
        testID={`delete-todo-${item.id}`}
      >
        <Feather name="x" size={16} color={AppColors.textSecondary} />
      </Pressable>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.header}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <View style={styles.headerLeft}>
          <Feather name="list" size={18} color={AppColors.primary} />
          <ThemedText style={styles.title}>To-Do List</ThemedText>
          <View style={styles.countBadge}>
            <ThemedText style={styles.countText}>
              {completedCount}/{todos.length}
            </ThemedText>
          </View>
        </View>
        <Feather
          name={isExpanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={AppColors.textSecondary}
        />
      </Pressable>

      {isExpanded ? (
        <View style={styles.content}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={newTodoText}
              onChangeText={setNewTodoText}
              placeholder="Add a new task..."
              placeholderTextColor={AppColors.textSecondary}
              onSubmitEditing={handleAddTodo}
              returnKeyType="done"
              testID="input-new-todo"
            />
            <Pressable
              style={[
                styles.addButton,
                !newTodoText.trim() && styles.addButtonDisabled,
              ]}
              onPress={handleAddTodo}
              disabled={!newTodoText.trim()}
              testID="button-add-todo"
            >
              <Feather name="plus" size={20} color={AppColors.white} />
            </Pressable>
          </View>

          {todos.length > 0 ? (
            <FlatList
              data={todos}
              renderItem={renderTodo}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              style={styles.list}
            />
          ) : (
            <View style={styles.emptyState}>
              <ThemedText style={styles.emptyText}>
                No tasks yet. Add one above!
              </ThemedText>
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.white,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: AppColors.border,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
    backgroundColor: AppColors.surface,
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
  countBadge: {
    backgroundColor: AppColors.primary + "20",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  countText: {
    fontSize: 12,
    fontWeight: "600",
    color: AppColors.primary,
  },
  content: {
    padding: Spacing.lg,
  },
  inputContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: AppColors.surface,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    fontSize: 14,
    color: AppColors.textPrimary,
  },
  addButton: {
    width: 44,
    height: 44,
    backgroundColor: AppColors.primary,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonDisabled: {
    opacity: 0.5,
  },
  list: {
    marginTop: Spacing.sm,
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  checkbox: {
    padding: 2,
  },
  uncheckedBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: AppColors.border,
  },
  checkedBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    backgroundColor: AppColors.success,
    alignItems: "center",
    justifyContent: "center",
  },
  todoText: {
    flex: 1,
    fontSize: 14,
    color: AppColors.textPrimary,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: AppColors.textSecondary,
  },
  deleteButton: {
    padding: Spacing.xs,
  },
  emptyState: {
    paddingVertical: Spacing.xl,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: AppColors.textSecondary,
  },
});
