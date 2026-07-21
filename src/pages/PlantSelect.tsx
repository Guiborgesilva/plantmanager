import React, { useEffect, useState } from 'react'
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    Button
} from 'react-native'

import { Header } from '../components/Header'
import { EnvironmentButton } from '../components/EnvironmentButton'
import { PlantCardPrimary } from '../components/PlantCardPrimary'
import { Load } from '../components/Load'
import type { PlantProps } from '../@types/interfaces'

import fonts from '../styles/fonts'
import colors from '../styles/colors'
import api from '../services/api'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RootParamList } from '../@types/interfaces'

interface EnvironmentProps {
    key: string
    title: string
}

export function PlantSelect() {
    const [environments, setEnvironments] = useState<EnvironmentProps[]>([])
    const [plants, setPlants] = useState<PlantProps[]>([])
    const [filteredPlants, setFilteredPlants] = useState<PlantProps[]>([])
    const [environmentSelected, setEnvironmentSelected] = useState('all')
    const [loading, setLoading] = useState(true)

    const [page, setPage] = useState(1)
    const [loadingMore, setLoadingMore] = useState(false)

    const navigation = useNavigation<NativeStackNavigationProp<RootParamList>>()

    function handleEnvironmentSelected(environment: string) {
        setEnvironmentSelected(environment)

        if (environment === 'all') return setFilteredPlants(plants)

        const filtered = plants.filter((plant) =>
            plant.environments.includes(environment)
        )

        setFilteredPlants(filtered)
    }

    async function fetchPlants() {
        const response = await api.get(
            `plants?_sort=name&_page=${page}&_per_page=8`
        )

        const data = response.data.data

        if (!data) return setLoading(true)

        if (page > 1) {
            setPlants((oldValue) => {
                const merged = [...oldValue, ...data]

                return merged.filter((plant, index, self) => {
                    return index === self.findIndex((p) => p.id === plant.id)
                })
            })
            setFilteredPlants((oldValue) => {
                const merged = [...oldValue, ...data]

                return merged.filter((plant, index, self) => {
                    return index === self.findIndex((p) => p.id === plant.id)
                })
            })
        } else {
            setPlants(data)
            setFilteredPlants(data)
        }
        setLoading(false)
        setLoadingMore(false)
    }

    function handleFetchMore(distance: number) {
        if (distance < 1) return
        if (loadingMore) return

        setLoadingMore(true)
        setPage((oldValue) => oldValue + 1)
    }

    function handlePlantSelect(plant: PlantProps) {
        navigation.navigate('PlantSave', { plant })
    }

    useEffect(() => {
        async function fetchEnvironment() {
            const { data } = await api.get('plants_environments?_sort=title')
            setEnvironments([
                {
                    key: 'all',
                    title: 'Todos'
                },
                ...data
            ])
        }

        fetchEnvironment()
    }, [])

    useEffect(() => {
        fetchPlants()
    }, [page])

    if (loading) return <Load />

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Header />
                <Text style={styles.title}>Em qual ambiente</Text>
                <Text style={styles.subtitle}>
                    Você quer colocar sua planta?
                </Text>
            </View>
            <View>
                <FlatList
                    data={environments}
                    keyExtractor={(item) => String(item.key)}
                    renderItem={({ item }) => (
                        <EnvironmentButton
                            title={item.title}
                            active={item.key === environmentSelected}
                            onPress={() => handleEnvironmentSelected(item.key)}
                        />
                    )}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.environmentlist}
                />
            </View>
            <View style={styles.plants}>
                <FlatList
                    data={filteredPlants}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) => (
                        <PlantCardPrimary
                            data={item}
                            onPress={() => handlePlantSelect(item)}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    numColumns={2}
                    onEndReachedThreshold={0.1}
                    onEndReached={({ distanceFromEnd }) =>
                        handleFetchMore(distanceFromEnd)
                    }
                    ListFooterComponent={
                        loadingMore ? (
                            <ActivityIndicator color={colors.green} />
                        ) : (
                            <></>
                        )
                    }
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    header: {
        paddingHorizontal: 30
    },
    title: {
        fontSize: 17,
        color: colors.heading,
        fontFamily: fonts.heading,
        lineHeight: 20,
        marginTop: 15
    },
    subtitle: {
        fontFamily: fonts.text,
        fontSize: 17,
        lineHeight: 20,
        color: colors.heading
    },
    environmentlist: {
        height: 40,
        justifyContent: 'center',
        paddingBottom: 5,
        paddingHorizontal: 30,
        marginVertical: 32
    },
    plants: {
        flex: 1,
        paddingHorizontal: 32,
        justifyContent: 'center'
    }
})
