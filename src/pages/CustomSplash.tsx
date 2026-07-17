import React from 'react'
import { View, Text, Image, StyleSheet } from 'react-native'

export function CustomSplash() {
    return (
        <View style={styles.container}>
            {/* Aqui você tem controle TOTAL, sem regras do Android */}
            <Image
                source={require('../../assets/splash.png')}
                style={styles.logo}
                resizeMode="contain"
            />
            <Text style={styles.title}>PlantManager</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff', // Mesma cor do app.json
        justifyContent: 'center',
        alignItems: 'center'
    },
    logo: {
        width: '100%',
        height: '100%'
    },
    title: {
        fontSize: 32,
        fontFamily: 'Jost_600SemiBold', // Suas fontes já vão estar carregadas!
        color: '#32B768',
        marginTop: 20
    }
})
