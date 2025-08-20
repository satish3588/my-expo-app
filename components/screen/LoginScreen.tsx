import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { RootStackParamsList } from 'components/navigation/AppNavigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


interface LoginScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamsList, 'LoginScreen'>;
}
const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const handleSubmit =()=>{
    navigation.navigate("DashBoardScren");
  }
  return (
   <SafeAreaView >
     <View className='mt-10 bg-white border rounded-xl p-6' >
      <Text className='text-center text-2xl font-bold p-4 '>Register</Text>
      <TextInput placeholder='Name' value='name' className='border border-gray-500 rounded-xl p-3 mb-3 '/>
      <TextInput placeholder='Age' value='age' className='border border-gray-500 rounded-xl p-3 mb-3 '/>
      <TextInput placeholder='Village' value='village' className='border border-gray-500 rounded-xl p-3 mb-3 '/>
      <TextInput placeholder='College' value='college' className='border border-gray-500 rounded-xl p-3 mb-3 '/>
      <TextInput placeholder='Email' value='email' className='border border-gray-500 rounded-xl p-3 mb-3 '/>
      <TextInput placeholder='Password' value='password' className='border border-gray-500 rounded-xl p-3 mb-3 '/>
      <TouchableOpacity className='bg-blue-600 rounded-xl p-3'>
        <Text className='text-center text-white text-lg font-semibold' onPress={handleSubmit}>Submit</Text>
      </TouchableOpacity>
    </View>
   </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({})