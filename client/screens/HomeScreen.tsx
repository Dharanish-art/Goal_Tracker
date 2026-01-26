import React, { useState, useCallback } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  RefreshControl,
  Pressable,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { CalendarWidget } from "@/components/CalendarWidget";
import { ProductivityGraph } from "@/components/ProductivityGraph";
import { TimeGoalSetter } from "@/components/TimeGoalSetter";
import { TodoList } from "@/components/TodoList";
import { EmptyState } from "@/components/EmptyState";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import {
  getUserProfile,
  getActivities,
  getTodos,
  saveTodo,
  deleteTodo,
  getDailyGoal,
  saveDailyGoal,
  getMarkedDates,
  getProductivityData,
  generateId,
  type UserProfile,
  type Activity,
  type Todo,
} from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [dailyGoal, setDailyGoal] = useState(60);
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [profileData, activitiesData, todosData, goalData] = await Promise.all([
        getUserProfile(),
        getActivities(),
        getTodos(),
        getDailyGoal(),
      ]);
      setProfile(profileData);
      setActivities(activitiesData);
      setTodos(todosData);
      setDailyGoal(goalData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  }, [loadData]);

  const handleAddTodo = useCallback(async (text: string) => {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    await saveTodo(newTodo);
    setTodos((prev) => [...prev, newTodo]);
  }, []);

  const handleToggleTodo = useCallback(async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      const updated = { ...todo, completed: !todo.completed };
      await saveTodo(updated);
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
    }
  }, [todos]);

  const handleDeleteTodo = useCallback(async (id: string) => {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleGoalChange = useCallback(async (minutes: number) => {
    setDailyGoal(minutes);
    await saveDailyGoal(minutes);
  }, []);

  const markedDates = getMarkedDates(activities);
  const productivityData = getProductivityData(activities, 7);
  const hasActivities = activities.length > 0;

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { paddingTop: headerHeight }]}>
        <ThemedText style={styles.loadingText}>Loading...</ThemedText>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={AppColors.primary}
        />
      }
    >
      <Pressable
        style={styles.welcomeCard}
        onPress={() => navigation.navigate("Profile")}
        testID="button-open-profile"
      >
        <View style={styles.welcomeContent}>
          <View style={styles.welcomeHeader}>
            <Feather name="sun" size={18} color={AppColors.white + "CC"} />
            <ThemedText style={styles.welcomeLabel}>Welcome back,</ThemedText>
          </View>
          <ThemedText style={styles.welcomeName}>
            {profile?.nickname || profile?.username || "User"}
          </ThemedText>
        </View>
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
      </Pressable>

      <View style={styles.section}>
        <CalendarWidget markedDates={markedDates} />
      </View>

      <View style={styles.section}>
        <TimeGoalSetter currentGoal={dailyGoal} onGoalChange={handleGoalChange} />
      </View>

      {hasActivities ? (
        <View style={styles.section}>
          <ProductivityGraph data={productivityData} />
        </View>
      ) : (
        <View style={styles.section}>
          <EmptyState
            image={require("../../assets/images/empty-home.png")}
            title="Start Tracking Today"
            message="Add your first activity in any category to see your productivity graph grow!"
          />
        </View>
      )}

      <View style={styles.section}>
        <TodoList
          todos={todos}
          onAddTodo={handleAddTodo}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      </View>
    </ScrollView>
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
  welcomeCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: AppColors.primary,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  welcomeContent: {
    flex: 1,
  },
  welcomeHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  welcomeLabel: {
    fontSize: 14,
    color: AppColors.white + "CC",
  },
  welcomeName: {
    fontSize: 22,
    fontWeight: "700",
    color: AppColors.white,
  },
  avatarContainer: {
    marginLeft: Spacing.md,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: AppColors.white + "40",
  },
  section: {
    marginBottom: Spacing.lg,
  },
});
