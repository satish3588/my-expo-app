import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamsList } from 'components/navigation/AppNavigation';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface StudentScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamsList, 'StudentScreen'>;
}

const StudentScreen = ({ navigation }: StudentScreenProps) => {
  const [studentId, setStudentId] = useState('anilphugare');
  const [password, setPassword] = useState('1436Anil');

  const handleLogin = () => {
    if (!studentId || !password) {
      Alert.alert('Error', 'Please enter both Student ID and Password');
      return;
    }
    // Alert.alert('Login Pressed', `ID: ${studentId}`);
    navigation.navigate('LoginScreen');
  };

  return (
    <SafeAreaView className="flex-1 justify-center px-6 bg-pink-500">
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <View className="items-center mt-10">
          <Text className="text-2xl font-bold  mb-8">
            Student Login
          </Text>

          <TextInput
            placeholder="Student ID"
            value={studentId}
            onChangeText={setStudentId}
            className="w-full border border-gray-800 rounded-lg p-4 mb-4 text-base"
            placeholderTextColor="#6b7280"
          />

          <TextInput
            placeholder="Student Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            className="w-full border border-gray-800 rounded-lg p-4 mb-6 text-base"
            placeholderTextColor="#6b7280"
          />

          <TouchableOpacity
            className="bg-blue-600 w-full py-4 rounded-lg"
            onPress={handleLogin}
          >
            <Text className="text-white text-center text-base font-semibold">
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default StudentScreen;
