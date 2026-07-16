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
