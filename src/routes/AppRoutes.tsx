import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Welcome } from '../pages/Welcome'
import { UserIdentification } from '../pages/UserIdentification'
import { Confirmation } from '../pages/Confirmation'
import {
    createStaticNavigation,
    type StaticParamList
} from '@react-navigation/native'

export type RootParamList = {
    Welcome: undefined
    UserIdentification: undefined
    Confirmation: undefined
}

const RootStack = createNativeStackNavigator({
    screens: {
        Welcome: Welcome,
        UserIdentification: UserIdentification,
        Confirmation: Confirmation
    },
    screenOptions: {
        headerShown: false
    }
})

export const Navigation = createStaticNavigation(RootStack)
