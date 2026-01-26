import React from "react";
import TrackingScreen from "./TrackingScreen";
import { AppColors } from "@/constants/theme";

export default function AptitudeScreen() {
  return (
    <TrackingScreen
      category="aptitude"
      emptyImage={require("../../assets/images/empty-aptitude.png")}
      emptyTitle="No Aptitude Activities Yet"
      emptyMessage="Start tracking your aptitude practice sessions, tests, and progress here."
      accentColor={AppColors.aptitude}
    />
  );
}
