import React from "react";
import TrackingScreen from "./TrackingScreen";
import { AppColors } from "@/constants/theme";

export default function CodingScreen() {
  return (
    <TrackingScreen
      category="coding"
      emptyImage={require("../../assets/images/empty-coding.png")}
      emptyTitle="No Coding Activities Yet"
      emptyMessage="Track your coding practice, problems solved, and projects worked on."
      accentColor={AppColors.coding}
    />
  );
}
