# TasksHub – Mobile Task Management Application

## Overview
TasksHub is a mobile task management application developed using React Native and Expo as part of the Mobile Application Development Practical Tutorial 07 at the University of Kelaniya.

The application allows users to create and save tasks, receive local notifications, manage student profile details, and select profile images from their device gallery.

## Technologies Used
- React Native
- Expo
- TypeScript
- Expo Router
- AsyncStorage
- Expo Notifications
- Expo Image Picker
- MaterialCommunityIcons

## Main Features

### 1. Dashboard
- Displays saved tasks.
- Retrieves task data from AsyncStorage.
- Uses useFocusEffect to refresh tasks when returning to Dashboard.
- Provides navigation to Add Task.

### 2. Add Task
- Accepts task names and descriptions.
- Validates user inputs.
- Saves tasks using AsyncStorage.
- Uses JSON.stringify() and JSON.parse().
- Triggers local notifications after successfully saving tasks.

### 3. Profile
- Stores student name and student ID.
- Selects profile images from the device gallery.
- Saves profile information locally.
- Provides functionality to clear stored data.

### 4. Navigation
- Bottom tab navigation for Dashboard and Profile.
- Stack navigation for the Add Task screen.

### 5. Keyboard Handling
- Uses KeyboardAvoidingView and ScrollView.
- Supports improved form accessibility when the keyboard is displayed.

## Project Structure

```text
src/
└── app/
    ├── _layout.tsx
    ├── add-task.tsx
    └── (tabs)/
        ├── _layout.tsx
        ├── index.tsx
        └── profile.tsx

Output_Screens/
```

## Installation and Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TasksHub
npm install
```

Install dependencies if required:

```bash
npx expo install
```

Start the application:

```bash
npx expo start
```

Open the application using Expo Go.

## Practical Learning Outcomes

- Understanding component state and persistent storage.
- Implementing AsyncStorage.
- Managing JSON data.
- Implementing hybrid navigation using Expo Router.
- Scheduling local notifications.
- Integrating Image Picker.
- Managing user profile information.
- Implementing useFocusEffect.

## Output Screenshots

Application screenshots and Image Picker proof are available in the Output_Screens folder.

## Developer

**Name:** A.L.H.K. LIYANAGE  
**Student ID:** PS/2022/100
**Course:** Mobile Application Development  
**University:** University of Kelaniya
