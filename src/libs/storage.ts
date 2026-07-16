import AsyncStorage from '@react-native-async-storage/async-storage'
import { format } from 'date-fns'
import type { PlantProps } from '../@types/interfaces'

interface StoragePlantProps {
    [id: string]: {
        data: PlantProps
    }
}

export async function savePlant(plant: PlantProps): Promise<void> {
    try {
        const data = await AsyncStorage.getItem('@plantmanager:plants')
        const oldPlants = data ? (JSON.parse(data) as StoragePlantProps) : {}

        const newPlant = {
            [plant.id]: {
                data: plant
            }
        }

        await AsyncStorage.setItem(
            '@plantmanager:plants',
            JSON.stringify({
                ...newPlant,
                ...oldPlants
            })
        )
    } catch (error) {
        throw new Error(String(error))
    }
}

export async function loadPlant(): Promise<PlantProps[]> {
    try {
        const data = await AsyncStorage.getItem('@plantmanager:plants')
        const plants = data ? (JSON.parse(data) as StoragePlantProps) : {}

        const plantsSorted = Object.keys(plants)
            .map((plantId) => {
                return {
                    ...plants[plantId].data,
                    hour: format(
                        new Date(plants[plantId].data.dateTimeNotification),
                        'HH:mm'
                    )
                }
            })

            .sort(
                (a, b) =>
                    new Date(a.dateTimeNotification).getTime() -
                    new Date(b.dateTimeNotification).getTime()
            )

        return plantsSorted
    } catch (error) {
        throw new Error(String(error))
    }
}
