import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamsList } from 'components/navigation/AppNavigation';
import { SafeAreaView } from 'react-native-safe-area-context';


interface HomeScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamsList, 'WelcomeScreen'>;
}
const HomeScreen = ({ navigation }: HomeScreenProps) => {
  return (
   <SafeAreaView>
     <View>
      <Text >HomeScreen</Text>
      <View>
        <Text className='font-bold text'>satish kamble </Text>
      </View>
    </View>
   </SafeAreaView>
  )
}

export default HomeScreen;

const styles = StyleSheet.create({
 
})