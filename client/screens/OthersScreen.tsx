import React from "react";
import TrackingScreen from "./TrackingScreen";
import { AppColors } from "@/constants/theme";

export default function OthersScreen() {
  return (
    <TrackingScreen
      category="others"
      emptyImage={require("../../assets/images/empty-others.png")}
      emptyTitle="No Other Activities Yet"
      emptyMessage="Track miscellaneous learning activities that don't fit other categories."
      accentColor={AppColors.others}
    />
  );
}
