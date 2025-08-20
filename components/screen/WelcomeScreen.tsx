import { View, Text, Image, TouchableOpacity, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamsList } from 'components/navigation/AppNavigation';
import HomeScreen from './HomeScreen';



interface WelcomeScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamsList, 'WelcomeScreen'>;
}
const WelcomeScreen = ({ navigation }: WelcomeScreenProps) => {

        useEffect(() => {
        setTimeout(() => {
        navigation.navigate("StudentScreen");
  }, 3500);

}, []);




  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style={'dark'} />
      <View className="flex-1 items-center justify-center space-y-10 bg-white">
        
        <View className="flex-row justify-center rounded-full">
          <Image source={require('../../assets/images.jpg')} style={{ width: 350, height: 400 }}/>
        </View>
       
        <View className=" flex space-y-4 mt-4">
             
                   <Text className="text-center text-3xl font-bold text-purple-500" style={{fontStyle:"italic"}}>Satish sir's Couching Classes</Text>
                   <Text className="text-center text-2xl font-bold text-purple-500" style={{fontStyle:"italic"}}>Degloor</Text> 
          </View>
        </View>
      
    </SafeAreaView>
  );
};

export default WelcomeScreen;