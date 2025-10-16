
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CheckinScreen from '../screens/CheckinScreen';
import MapScreen from '../screens/MapScreen';
import HistoryScreen from '../screens/HistoryScreen';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';  

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Check-in"
      activeColor="#fff"
      inactiveColor="#bdc3c7"
      barStyle={{ backgroundColor: '#007BFF' }}
    >
      <Tab.Screen
        name="Check-in"
        component={CheckinScreen}
        options={{
          tabBarLabel: 'Check-in',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="map-marker-plus" color={color} size={26} />
          ),
        }}
      />
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarLabel: 'Map',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="map-marker-plus" color={color} size={26} />
          ),
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          tabBarLabel: 'History',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="map-marker-plus" color={color} size={26} />
          ),
        }}
      />
      
    </Tab.Navigator>
  );
}
