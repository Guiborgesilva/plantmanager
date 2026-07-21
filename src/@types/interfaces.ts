import type { NavigatorScreenParams } from '@react-navigation/native'

export interface PlantProps {
    id: string
    name: string
    about: string
    water_tips: string
    photo: string
    environments: string[]
    frequency: {
        times: number
        repeat_every: string
    }
    dateTimeNotification: Date
    hour: string
}

export type RootParamList = {
    Welcome: undefined
    UserIdentification: undefined
    Confirmation: ConfirmationProps
    PlantSave: {
        plant: PlantProps
    }
    Home: NavigatorScreenParams<TabParamList>
}

export type TabParamList = {
    PlantSelect: undefined
    MyPlants: undefined
}

export interface ConfirmationProps {
    title: string
    subtitle: string
    buttonTitle: string
    icon: 'smile' | 'hug'
    nextScreen: ConfirmationNextScreen
}

export type ConfirmationNextScreen =
    | 'Welcome'
    | 'UserIdentification'
    | 'PlantSelect'
    | 'MyPlants'
