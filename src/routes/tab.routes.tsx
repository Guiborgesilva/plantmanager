import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import colors from '../styles/colors'
import { PlantSelect } from '../pages/PlantSelect'
import { MaterialIcons } from '@expo/vector-icons'
import { MyPlants } from '../pages/MyPlants'

const AppTab = createBottomTabNavigator()

export default function AuthRoutes() {
    return (
        <AppTab.Navigator
            screenOptions={{
                tabBarActiveTintColor: colors.green,
                tabBarInactiveTintColor: colors.heading,
                tabBarLabelPosition: 'beside-icon',
                tabBarStyle: {
                    paddingVertical: 20,
                    height: 120
                },
                headerShown: false
            }}
        >
            <AppTab.Screen
                name="PlantSelect"
                component={PlantSelect}
                options={{
                    tabBarIcon: ({ size, color }) => (
                        <MaterialIcons
                            name="add-circle-outline"
                            size={size}
                            color={color}
                        />
                    ),
                    tabBarLabel: 'Nova Planta'
                }}
            />
            <AppTab.Screen
                name="MyPlants"
                component={MyPlants}
                options={{
                    tabBarIcon: ({ size, color }) => (
                        <MaterialIcons
                            name="format-list-bulleted"
                            size={size}
                            color={color}
                        />
                    ),
                    tabBarLabel: 'Minhas Plantas'
                }}
            />
        </AppTab.Navigator>
    )
}
