import React, { createContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import PomodoroTimerScreen from './src/screens/PomodoroTimerScreen';
import getTabIcon from './src/shared/getTabIcon';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Main from './src/screens/HomeScreen/Main';
import CreateTask from './src/screens/HomeScreen/CreateTask';
import ProfileScreen from './src/screens/AuthScreen/ProfileScreen';
import LogInScreen from './src/screens/AuthScreen/LogInScreen';
import SignInScreen from './src/screens/AuthScreen/SignInScreen';
import CheckEmailScreen from './src/screens/AuthScreen/CheckEmailScreen';
import Store from './src/store/store';
import TaskScreen from './src/screens/HomeScreen/TaskScreen';

interface State {
  store: Store;
}

const store = new Store();
export const Context = createContext<State>({ store });

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const AuthStack = createNativeStackNavigator();

function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Main" component={Main} />
      <HomeStack.Screen
        name="CreateTask"
        component={CreateTask}
        options={{ presentation: 'modal' }}
      />
      <HomeStack.Screen
        name="Task"
        component={TaskScreen}
        options={{ presentation: 'modal' }}
      />
    </HomeStack.Navigator>
  );
}

function AuthStackScreen() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Profile" component={ProfileScreen} />
      <AuthStack.Screen
        name="LogIn"
        component={LogInScreen}
        options={{ presentation: 'modal' }}
      />
      <AuthStack.Screen
        name="SignIn"
        component={SignInScreen}
        options={{ presentation: 'modal' }}
      />
      <AuthStack.Screen
        name="CheckEmail"
        component={CheckEmailScreen}
        options={{ presentation: 'modal' }}
      />
    </AuthStack.Navigator>
  );
}

function App() {
  return (
    <Context.Provider value={{ store }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused }) => getTabIcon({ route, focused }),
            tabBarStyle: {
              paddingTop: 10,
              height: 100,
            },
            tabBarShowLabel: false,
          })}
        >
          <Tab.Screen name="Home" component={HomeStackScreen} />
          <Tab.Screen name="PomodoroTimer" component={PomodoroTimerScreen} />
          <Tab.Screen name="Profile" component={AuthStackScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </Context.Provider>
  );
}

export default App;
