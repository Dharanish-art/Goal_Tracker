import React from "react";
import TrackingScreen from "./TrackingScreen";
import { AppColors } from "@/constants/theme";

export default function ProjectsScreen() {
  return (
    <TrackingScreen
      category="projects"
      emptyImage={require("../../assets/images/empty-projects.png")}
      emptyTitle="No Project Activities Yet"
      emptyMessage="Document your project work, milestones achieved, and learnings."
      accentColor={AppColors.projects}
    />
  );
}
