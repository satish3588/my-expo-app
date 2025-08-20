import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "components/screen/HomeScreen";
import LoginScreen from "components/screen/LoginScreen";
import SingUpScreen from "components/screen/SingUpScreen";
import WelcomeScreen from "components/screen/WelcomeScreen";
import StudentScreen from "components/screen/StudentScreen";
import DashBoardScren from "components/screen/DashBoardScren";
import ProfileScreen from "components/screen/ProfileScreen";

export type RootStackParamsList = {
  StudentScreen: undefined;
  SignUpScreen: undefined;
  LoginScreen: undefined;
  WelcomeScreen: undefined;
  Home: undefined;
  DashBoardScren: undefined;
  ProfileScreen :undefined
}

const Stack = createNativeStackNavigator<RootStackParamsList>();

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="WelcomeScreen"

        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="StudentScreen" component={StudentScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SignUpScreen" component={SingUpScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="DashBoardScren" component={DashBoardScren} />
         <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>


  )
}

export default AppNavigation;