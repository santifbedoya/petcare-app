import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import PetListScreen from './src/screens/PetListScreen';
import PetDetailScreen from './src/screens/PetDetailScreen';
import RegisterPetScreen from './src/screens/RegisterPetScreen';
import TipsScreen from './src/screens/TipsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const PetsStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#FFFFFF' },
      headerTintColor: '#1A202C',
      headerTitleStyle: { fontWeight: '700' },
      headerShadowVisible: false,
    }}
  >
    <Stack.Screen
      name="PetList"
      component={PetListScreen}
      options={{ title: 'Mis Mascotas', headerShown: false }}
    />
    <Stack.Screen
      name="PetDetail"
      component={PetDetailScreen}
      options={{ title: 'Detalle' }}
    />
  </Stack.Navigator>
);

const App = () => (
  <SafeAreaProvider>
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            const icons = {
              Mascotas: focused ? '🐾' : '🐾',
              Registrar: focused ? '➕' : '➕',
              Consejos: focused ? '💡' : '💡',
            };
            return <Text style={{ fontSize: 20 }}>{icons[route.name]}</Text>;
          },
          tabBarActiveTintColor: '#4299E1',
          tabBarInactiveTintColor: '#A0AEC0',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#E2E8F0',
            borderTopWidth: 1,
            paddingBottom: 4,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          headerShown: false,
        })}
      >
        <Tab.Screen name="Mascotas" component={PetsStack} />
        <Tab.Screen name="Registrar" component={RegisterPetScreen} />
        <Tab.Screen name="Consejos" component={TipsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  </SafeAreaProvider>
);

export default App;
