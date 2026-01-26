import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Rect, Line, Text as SvgText } from "react-native-svg";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";

interface ProductivityGraphProps {
  data: { date: string; count: number }[];
}

export function ProductivityGraph({ data }: ProductivityGraphProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);
  const barWidth = 28;
  const graphHeight = 120;
  const graphWidth = data.length * (barWidth + 8);

  const getDayLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2);
  };

  const totalActivities = data.reduce((sum, d) => sum + d.count, 0);
  const averagePerDay = (totalActivities / data.length).toFixed(1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <ThemedText style={styles.title}>Weekly Activity</ThemedText>
          <ThemedText style={styles.subtitle}>Last 7 days</ThemedText>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <ThemedText style={styles.statValue}>{totalActivities}</ThemedText>
            <ThemedText style={styles.statLabel}>Total</ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <ThemedText style={styles.statValue}>{averagePerDay}</ThemedText>
            <ThemedText style={styles.statLabel}>Avg/day</ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.graphContainer}>
        <Svg width={graphWidth} height={graphHeight + 30}>
          {[0.25, 0.5, 0.75, 1].map((ratio) => (
            <Line
              key={ratio}
              x1={0}
              y1={graphHeight - graphHeight * ratio}
              x2={graphWidth}
              y2={graphHeight - graphHeight * ratio}
              stroke={AppColors.border}
              strokeWidth={1}
              strokeDasharray="4,4"
            />
          ))}

          {data.map((item, index) => {
            const barHeight = Math.max(
              (item.count / maxCount) * graphHeight,
              4
            );
            const x = index * (barWidth + 8);
            const y = graphHeight - barHeight;

            return (
              <React.Fragment key={item.date}>
                <Rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx={6}
                  fill={
                    item.count > 0
                      ? AppColors.primary
                      : AppColors.border
                  }
                />
                <SvgText
                  x={x + barWidth / 2}
                  y={graphHeight + 16}
                  fontSize={11}
                  fill={AppColors.textSecondary}
                  textAnchor="middle"
                >
                  {getDayLabel(item.date)}
                </SvgText>
                {item.count > 0 ? (
                  <SvgText
                    x={x + barWidth / 2}
                    y={y - 6}
                    fontSize={10}
                    fontWeight="600"
                    fill={AppColors.primary}
                    textAnchor="middle"
                  >
                    {item.count}
                  </SvgText>
                ) : null}
              </React.Fragment>
            );
          })}
        </Svg>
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
    alignItems: "flex-start",
    marginBottom: Spacing.lg,
  },
  headerLeft: {
    gap: Spacing.xs,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: AppColors.textSecondary,
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  stat: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: AppColors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: AppColors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: AppColors.border,
  },
  graphContainer: {
    alignItems: "center",
    paddingTop: Spacing.sm,
  },
});
