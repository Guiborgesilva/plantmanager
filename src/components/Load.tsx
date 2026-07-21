import React from 'react'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import LottieView from 'lottie-react-native'
import loadAnimation from '../assets/load.json'
import colors from '../styles/colors'
import { useNavigation } from '@react-navigation/native'
import { PlantSelect } from '../pages/PlantSelect'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RootParamList } from '../@types/interfaces'

export function Load() {
    return (
        <View style={styles.container}>
            <LottieView
                source={loadAnimation}
                autoPlay
                loop
                style={styles.animation}
            />
        </View>
    )
}

export function LoadMessageIfNotHavePlant() {
    const navigation = useNavigation<NativeStackNavigationProp<RootParamList>>()

    function handleReturnToPlantSelect() {
        navigation.navigate('Home', {
            screen: 'PlantSelect'
        })
    }

    return (
        <View style={styles.containerMessage}>
            <Text style={styles.title}>Ainda sem plantas para regar!</Text>
            <TouchableOpacity
                style={styles.turnBack}
                onPress={handleReturnToPlantSelect}
            >
                <Text style={styles.turnBackText}>
                    Escolha a sua planta favorita!
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    containerMessage: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32
    },
    animation: {
        backgroundColor: 'transparent',
        width: 200,
        height: 200
    },
    title: {
        fontSize: 24,
        color: colors.heading
    },
    turnBack: {
        backgroundColor: colors.green_light,
        width: 232,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 20
    },
    turnBackText: {
        fontSize: 16,
        color: colors.green_dark
    }
})
