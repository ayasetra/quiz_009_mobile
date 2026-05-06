import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MaterialIcons } from "@expo/vector-icons";

import Dashboard from "./pages/Dashboard";
import Laporan from "./pages/Laporan"; 
import Riwayat from "./pages/Riwayat";

const Tab = createBottomTabNavigator();


export default function App() {
  return (
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ tabBarActiveTintColor: "#0056a0", headerShown: false }} >
          <Tab.Screen
            name="Dashboard"
            component={Dashboard}
            options={{
              tabBarLabel: "Dashboard",
              tabBarIcon: ({ color }) => <MaterialIcons name="home" size={24} color={color} />
            }}
          />
          <Tab.Screen
            name="Laporan"
            component={Laporan}
            options={{
              tabBarLabel: "Laporan",
              tabBarIcon: ({ color }) => <MaterialIcons name="description" size={24} color={color} />
            }}
          />
          <Tab.Screen
            name="Riwayat"
            component={Riwayat}
            options={{
              tabBarLabel: "Riwayat",
              tabBarIcon: ({ color }) => <MaterialIcons name="history" size={24} color={color} />
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
  );
}


