import React, { useEffect, useState } from 'react'
import * as SplashScreen from 'expo-splash-screen'
import { Welcome } from './src/pages/Welcome'
import { UserIdentification } from './src/pages/UserIdentification'

import {
    useFonts,
    Jost_400Regular,
    Jost_600SemiBold
} from '@expo-google-fonts/jost'
import { Confirmation } from './src/pages/Confirmation'

SplashScreen.preventAutoHideAsync()

export default function App() {
    const [fontsLoaded] = useFonts({
        Jost_400Regular,
        Jost_600SemiBold
    })

    const [isReady, setIsReady] = useState(false)

    useEffect(() => {
        async function hideSplash() {
            if (fontsLoaded) {
                await SplashScreen.hideAsync()
            }
        }

        hideSplash()
    }, [fontsLoaded])

    if (!fontsLoaded) {
        return null
    }

    return (
        <>
            {/* <Welcome /> */}
            {/* <UserIdentification /> */}
            <Confirmation />
        </>
    )
}
