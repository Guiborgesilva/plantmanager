import React, { useEffect, useState } from 'react'
import * as SplashScreen from 'expo-splash-screen'

import {
    useFonts,
    Jost_400Regular,
    Jost_600SemiBold
} from '@expo-google-fonts/jost'

import { Navigation } from './src/routes/AppRoutes'

SplashScreen.preventAutoHideAsync()

export default function App() {
    const [fontsLoaded] = useFonts({
        Jost_400Regular,
        Jost_600SemiBold
    })

    // const [isReady, setIsReady] = useState(false)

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

    return <Navigation />
}
