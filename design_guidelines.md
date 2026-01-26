# Goal Tracker App - Design Guidelines

## Brand Identity
**Purpose**: Personal productivity tracker for goal-oriented learning and skill development across multiple domains (aptitude, coding, projects).

**Aesthetic Direction**: Clean and motivational - combines modern minimalism with encouraging visual feedback. Uses subtle gradients and progress visualization to create a sense of achievement.

**Memorable Element**: Interactive calendar with color-coded activity markers and dynamic productivity graph that grows with user effort.

## Navigation Architecture

**Root Navigation**: Tab Navigation (5 tabs)
- Home
- Aptitude
- Coding
- Projects
- Others

**First Launch**: Stack navigation for onboarding (username/nickname setup) → auto-navigate to Home on subsequent launches.

**Profile**: Modal screen accessible via avatar button (top-right on Home screen).

## Screen-by-Screen Specifications

### Onboarding (First Launch Only)
- **Purpose**: Collect username and nickname
- **Layout**: 
  - No header
  - Centered form with welcome illustration
  - Text inputs for username and nickname
  - Submit button below form
  - Top inset: insets.top + Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**: TextInput (2), Primary Button, Illustration
- **Storage**: Save to AsyncStorage with key `user_onboarded`

### Home Screen
- **Purpose**: Dashboard overview of all activities
- **Layout**:
  - Transparent header with profile avatar button (top-right)
  - ScrollView content area
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
- **Components** (in order):
  1. Welcome card: "Welcome back, [Username]!" with decorative accent
  2. Calendar widget: Shows current month with colored dots on dates with logged activities (violet for aptitude, sky blue for coding, coral for projects, gray for others)
  3. Time setting section: Quick-add buttons for setting daily study time goal
  4. Productivity graph: Line/bar chart showing activity count over last 7/30 days
  5. To-Do List section: Collapsible list with checkbox items, add button
- **Empty State**: "Start tracking your goals today!" illustration when no activities logged

### Profile Modal
- **Purpose**: View/edit user settings
- **Layout**:
  - Modal with close button (top-left)
  - Content: Profile picture (tap to change), username, nickname, app version
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**: Avatar picker, Text displays, Close button

### Tracking Screens (Aptitude, Coding, Projects, Others)
- **Purpose**: Log and view activity history by category
- **Layout**:
  - Default header with title, add button (top-right)
  - List of activity cards, reverse chronological
  - Floating action button (bottom-right) for quick add
  - Top inset: Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
- **Activity Card Components**:
  - Date badge
  - Topic name (text input field when editing)
  - Completion toggle: Full/Partial (pill buttons)
  - Test taken toggle: Yes/No (pill buttons)
  - Score field (number input, shown when test = Yes)
- **Empty State**: Category-specific illustration with "No [category] activities yet" message
- **FAB Shadow**: shadowOffset {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2

### Add/Edit Activity Modal
- **Purpose**: Create or edit activity entry
- **Layout**:
  - Modal with "Save" (top-right), "Cancel" (top-left)
  - Scrollable form
  - Bottom inset: insets.bottom + Spacing.xl
- **Form Fields**: Date picker, Topic input, Completion buttons, Test taken buttons, Score input (conditional)

## Color Palette
- **Primary**: #7C3AED (Violet) - tab icons, buttons, accents
- **Secondary**: #0EA5E9 (Sky Blue) - coding category, interactive elements
- **Accent**: #F97316 (Coral) - projects category, progress highlights
- **Background**: #FFFFFF (White) - screen backgrounds
- **Surface**: #F8FAFC (Light Gray) - cards, input fields
- **Text Primary**: #1E293B (Dark Slate)
- **Text Secondary**: #64748B (Slate Gray)
- **Success**: #10B981 (Green) - full completion
- **Warning**: #F59E0B (Amber) - partial completion
- **Border**: #E2E8F0 (Light Border)

## Typography
- **Font**: System default (SF Pro for iOS, Roboto for Android)
- **Type Scale**:
  - Heading 1: 28px, Bold - screen titles
  - Heading 2: 22px, Semibold - section headers
  - Body: 16px, Regular - main content
  - Caption: 14px, Regular - labels, metadata
  - Small: 12px, Regular - timestamps, version info

## Visual Design
- Tab bar: Gradient background (violet to sky blue)
- Active tab: White icon with label
- Inactive tab: 60% opacity white
- Cards: White surface with 1px border, 12px corner radius
- Buttons: 8px corner radius, haptic feedback on press
- Toggle buttons: Pill shape, filled when active
- Icons: Feather icons from @expo/vector-icons

## Assets to Generate

**Required:**
1. **icon.png** - Violet gradient with minimalist calendar/checkmark symbol (app icon)
2. **splash-icon.png** - Same as app icon for splash screen
3. **onboarding-welcome.png** - Illustration of person with checklist and calendar (onboarding screen)
4. **empty-home.png** - Open calendar with plant growing (home screen, no activities)
5. **empty-aptitude.png** - Stack of books with violet accent (aptitude screen)
6. **empty-coding.png** - Computer with code symbols, sky blue accent (coding screen)
7. **empty-projects.png** - Lightbulb with gears, coral accent (projects screen)
8. **empty-others.png** - Compass/map icon, gray accent (others screen)
9. **default-avatar.png** - Circular gradient avatar placeholder (profile)

**Storage**: Use AsyncStorage for all persistent data (user profile, activities, to-dos, settings).