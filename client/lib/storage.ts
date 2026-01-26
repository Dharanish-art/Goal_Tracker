import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  USER_PROFILE: "@goal_tracker_user_profile",
  ACTIVITIES: "@goal_tracker_activities",
  TODOS: "@goal_tracker_todos",
  ONBOARDED: "@goal_tracker_onboarded",
  DAILY_GOAL: "@goal_tracker_daily_goal",
};

export interface UserProfile {
  username: string;
  nickname: string;
  profilePicture?: string;
}

export interface Activity {
  id: string;
  category: "aptitude" | "coding" | "projects" | "others";
  date: string;
  topic: string;
  completionStatus: "full" | "partial";
  testTaken: boolean;
  score?: number;
  createdAt: string;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export async function getOnboardingStatus(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDED);
    return value === "true";
  } catch {
    return false;
  }
}

export async function setOnboardingStatus(status: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDED, status.toString());
  } catch (error) {
    console.error("Error saving onboarding status:", error);
  }
}

export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.USER_PROFILE,
      JSON.stringify(profile)
    );
  } catch (error) {
    console.error("Error saving user profile:", error);
  }
}

export async function getActivities(): Promise<Activity[]> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

export async function saveActivity(activity: Activity): Promise<void> {
  try {
    const activities = await getActivities();
    const existingIndex = activities.findIndex((a) => a.id === activity.id);
    if (existingIndex >= 0) {
      activities[existingIndex] = activity;
    } else {
      activities.push(activity);
    }
    await AsyncStorage.setItem(
      STORAGE_KEYS.ACTIVITIES,
      JSON.stringify(activities)
    );
  } catch (error) {
    console.error("Error saving activity:", error);
  }
}

export async function deleteActivity(activityId: string): Promise<void> {
  try {
    const activities = await getActivities();
    const filtered = activities.filter((a) => a.id !== activityId);
    await AsyncStorage.setItem(
      STORAGE_KEYS.ACTIVITIES,
      JSON.stringify(filtered)
    );
  } catch (error) {
    console.error("Error deleting activity:", error);
  }
}

export async function getActivitiesByCategory(
  category: Activity["category"]
): Promise<Activity[]> {
  const activities = await getActivities();
  return activities
    .filter((a) => a.category === category)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export async function getTodos(): Promise<Todo[]> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.TODOS);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

export async function saveTodo(todo: Todo): Promise<void> {
  try {
    const todos = await getTodos();
    const existingIndex = todos.findIndex((t) => t.id === todo.id);
    if (existingIndex >= 0) {
      todos[existingIndex] = todo;
    } else {
      todos.push(todo);
    }
    await AsyncStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
  } catch (error) {
    console.error("Error saving todo:", error);
  }
}

export async function deleteTodo(todoId: string): Promise<void> {
  try {
    const todos = await getTodos();
    const filtered = todos.filter((t) => t.id !== todoId);
    await AsyncStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error deleting todo:", error);
  }
}

export async function getDailyGoal(): Promise<number> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.DAILY_GOAL);
    return value ? parseInt(value, 10) : 60;
  } catch {
    return 60;
  }
}

export async function saveDailyGoal(minutes: number): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.DAILY_GOAL, minutes.toString());
  } catch (error) {
    console.error("Error saving daily goal:", error);
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function getProductivityData(
  activities: Activity[],
  days: number = 7
): { date: string; count: number }[] {
  const result: { date: string; count: number }[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = formatDate(date);
    const count = activities.filter((a) => a.date === dateStr).length;
    result.push({ date: dateStr, count });
  }

  return result;
}

export function getMarkedDates(
  activities: Activity[]
): Record<string, { dots: { key: string; color: string }[] }> {
  const colorMap: Record<Activity["category"], string> = {
    aptitude: "#7C3AED",
    coding: "#0EA5E9",
    projects: "#F97316",
    others: "#64748B",
  };

  const markedDates: Record<string, { dots: { key: string; color: string }[] }> =
    {};

  activities.forEach((activity) => {
    if (!markedDates[activity.date]) {
      markedDates[activity.date] = { dots: [] };
    }

    const existingDot = markedDates[activity.date].dots.find(
      (d) => d.key === activity.category
    );
    if (!existingDot) {
      markedDates[activity.date].dots.push({
        key: activity.category,
        color: colorMap[activity.category],
      });
    }
  });

  return markedDates;
}
