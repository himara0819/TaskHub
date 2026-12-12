
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHeaderHeight } from '@react-navigation/elements';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useState } from 'react';

import {
    Alert,
    Image,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
} from 'react-native';

export default function AddTaskScreen() {
  const headerHeight = useHeaderHeight();

  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');

  // Save task
  const saveTask = async () => {
    // Validate input fields
    if (!taskName.trim() || !taskDescription.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      // 1. Get existing tasks
      const existingTasks = await AsyncStorage.getItem('tasks');

      const tasksArray = existingTasks
        ? JSON.parse(existingTasks)
        : [];

      // 2. Create a new task
      const newTask = {
        id: Date.now().toString(),
        taskName: taskName.trim(),
        taskDescription: taskDescription.trim(),
      };

      tasksArray.push(newTask);

      // 3. Save tasks using JSON.stringify
      await AsyncStorage.setItem(
        'tasks',
        JSON.stringify(tasksArray)
      );

      // 4. Request notification permission
      const permission =
        await Notifications.requestPermissionsAsync();

      // 5. Send local notification
      if (permission.granted) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Task Saved Successfully! 🎉',
            body: `Don't forget to complete ${taskName}.`,
            sound: true,
          },
          trigger: null,
        });
      }

      // 6. Return to Dashboard
      router.back();

    } catch (error) {
      console.error('Failed to save task:', error);
      Alert.alert('Error', 'Failed to save task.');
    }
  };

  // User Interface
  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ImageBackground
        source={{
          uri: 'https://img.magnific.com/free-vector/isometric-time-management-concept-illustrated_52683-55534.jpg?semt=ais_hybrid&w=740&q=80',
        }}
        style={styles.background}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
        >
          {/* Banner Image */}
          <Image
            source={{
              uri: 'https://static.vecteezy.com/system/resources/previews/016/921/110/non_2x/business-task-management-illustration-concept-on-white-background-vector.jpg',
            }}
            style={styles.banner}
            resizeMode="contain"
          />

          {/* Task Name */}
          <Text style={styles.label}>Task Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter task name"
            placeholderTextColor="#777"
            value={taskName}
            onChangeText={setTaskName}
            returnKeyType="next"
          />

          {/* Task Description */}
          <Text style={styles.label}>Task Description</Text>

          <TextInput
            style={styles.description}
            placeholder="Enter task description"
            placeholderTextColor="#777"
            value={taskDescription}
            onChangeText={setTaskDescription}
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
          />

          {/* Save Task Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={saveTask}
          >
            <Text style={styles.buttonText}>
              Save Task
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

// Styles
const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },

  background: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    paddingBottom: 50,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },

  banner: {
    width: '100%',
    height: 180,
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#222',
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    color: '#222',
  },

  description: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    height: 100,
    marginBottom: 25,
    fontSize: 16,
    color: '#222',
  },

  button: {
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
