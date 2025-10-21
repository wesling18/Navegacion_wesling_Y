import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import AntDesign from '@expo/vector-icons/AntDesign';
import { FontAwesome } from '@expo/vector-icons';
import 'react-native-gesture-handler';

import DetailHome from "./Screens/DetailHome";
import AnotherHome from "./Screens/AnotherHome";
import Settings from "./Screens/Settings";
import Users from "./Screens/Users";
import HomeScreen from "./Screens/HomeScreen";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

function DrawerNavigate() {
    return (
        <Drawer.Navigator initialRouteName="User">
            <Drawer.Screen name="User" component={Users} />
            <Drawer.Screen name="DetailHome" component={DetailHome} />
            <Drawer.Screen name="OtroDetalle" component={AnotherHome} />
        </Drawer.Navigator>
    );
}

function StackDetailHome() {
    return (
        <Stack.Navigator initialRouteName="HomeScreen">
            <Stack.Screen name="HomeScreen" component={HomeScreen} />
            <Stack.Screen name="DetailHome" component={DetailHome} />
            <Stack.Screen name="AnotherHome" component={AnotherHome} />
        </Stack.Navigator>
    );
}

function MyTabs() {
    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{
                tabBarActiveTintColor: 'purple',
            }}>
            <Tab.Screen
                name="Home"
                component={StackDetailHome}
                options={{
                    tabBarLabel: 'HomeScreen',
                    tabBarIcon: ({ color, size }) => (
                        <AntDesign name="home" size={30} color={color} />
                    ),
                    headerShown: false,
                }}
            />
            <Tab.Screen
                name="Settings"
                component={Settings}
                options={{
                    tabBarLabel: 'Settings',
                    tabBarIcon: ({ color, size }) => (
                        <AntDesign name="setting" size={30} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Users"
                component={DrawerNavigate}
                options={{
                    tabBarLabel: 'Users',
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="users" size={24} color={color} />
                    ),
                    headerShown: false,
                }}
            />
        </Tab.Navigator>
    );
}

export default function Navegacion() {
    return (
        <NavigationContainer>
            <MyTabs />
        </NavigationContainer>
    );
}