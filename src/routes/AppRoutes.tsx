import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { createStaticNavigation } from '@react-navigation/native'
import type { ConfirmationProps, PlantProps } from '../@types/interfaces'

import { Welcome } from '../pages/Welcome'
import { UserIdentification } from '../pages/UserIdentification'
import { Confirmation } from '../pages/Confirmation'
import { PlantSave } from '../pages/PlantSave'
import { MyPlants } from '../pages/MyPlants'
import AuthRoutes from './tab.routes'

const RootStack = createNativeStackNavigator({
    initialRouteName: 'Welcome',
    screens: {
        Welcome: Welcome,
        UserIdentification: UserIdentification,
        Confirmation: Confirmation,
        PlantSave: PlantSave,
        Home: AuthRoutes
    },
    screenOptions: {
        headerShown: false
    }
})

export const Navigation = createStaticNavigation(RootStack)
