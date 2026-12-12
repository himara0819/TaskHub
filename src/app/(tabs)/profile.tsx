
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHeaderHeight } from '@react-navigation/elements';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';

import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from 'react-native';

export default function ProfileScreen() {
  const headerHeight = useHeaderHeight();

  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Load saved profile
  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const storedProfile = await AsyncStorage.getItem('studentProfile');

      if (storedProfile) {
        const data = JSON.parse(storedProfile);

        setStudentName(data.name || '');
        setStudentId(data.id || '');
        setProfileImage(data.imageUri || null);
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  // Select image from gallery
  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission Required',
        'Please allow this app to access your photos.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      setProfileImage(result.assets[0].uri);
    }
  };

  // Save profile
  const saveProfileData = async () => {
    if (!studentName.trim() || !studentId.trim()) {
      Alert.alert(
        'Error',
        'Please enter both Name and Student ID.'
      );
      return;
    }

    try {
      const profileData = {
        name: studentName,
        id: studentId,
        imageUri: profileImage,
      };

      await AsyncStorage.setItem(
        'studentProfile',
        JSON.stringify(profileData)
      );

      Alert.alert(
        'Success',
        'Profile details saved successfully!'
      );
    } catch (error) {
      console.error('Failed to save profile:', error);
      Alert.alert('Error', 'Failed to save profile.');
    }
  };

  // Clear all stored data
  const clearAllData = async () => {
    try {
      await AsyncStorage.clear();

      setStudentName('');
      setStudentId('');
      setProfileImage(null);

      Alert.alert(
        'Success',
        'All local data has been wiped.'
      );
    } catch (error) {
      console.error('Failed to clear storage:', error);
      Alert.alert('Error', 'Failed to clear storage.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
      >
        {/* Profile Image */}
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={{
              uri:
                profileImage ||
                'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
            }}
            style={styles.avatar}
          />

          <Text style={styles.editText}>
            ✏️ Change Photo
          </Text>
        </TouchableOpacity>

        {/* Profile Heading */}
        <Text style={styles.heading}>
          Student Profile
        </Text>

        {/* Student Name */}
        <Text style={styles.label}>Name</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#777"
          value={studentName}
          onChangeText={setStudentName}
          returnKeyType="next"
        />

        {/* Student ID */}
        <Text style={styles.label}>Student ID</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your Student ID"
          placeholderTextColor="#777"
          value={studentId}
          onChangeText={setStudentId}
          returnKeyType="done"
        />

        {/* Save Button */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveProfileData}
        >
          <Text style={styles.buttonText}>
            Save Details
          </Text>
        </TouchableOpacity>

        {/* Clear Data Button */}
        <TouchableOpacity
          style={styles.clearButton}
          onPress={() =>
            Alert.alert(
              'Clear All Data',
              'Are you sure you want to delete all saved data?',
              [
                {
                  text: 'Cancel',
                  style: 'cancel',
                },
                {
                  text: 'Clear',
                  style: 'destructive',
                  onPress: clearAllData,
                },
              ]
            )
          }
        >
          <Text style={styles.buttonText}>
            Clear All Tasks
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Styles
const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    padding: 25,
    paddingBottom: 50,
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#DCE6F1',
  },

  editText: {
    textAlign: 'center',
    color: '#1677E8',
    marginTop: 8,
    fontSize: 16,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
  },

  label: {
    alignSelf: 'flex-start',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },

  input: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    color: '#222',
  },

  saveButton: {
    width: '100%',
    backgroundColor: '#0879E8',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },

  clearButton: {
    width: '100%',
    backgroundColor: 'red',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
