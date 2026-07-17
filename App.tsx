import React, { useEffect, useState } from 'react'
import * as SplashScreen from 'expo-splash-screen'
import * as Notifications from 'expo-notifications'

import {
    useFonts,
    Jost_400Regular,
    Jost_600SemiBold
} from '@expo-google-fonts/jost'

import { Navigation } from './src/routes/AppRoutes'
import { CustomSplash } from './src/pages/CustomSplash'
import type { PlantProps } from './src/@types/interfaces'

SplashScreen.hideAsync()

// Sem isso, notificações agendadas não aparecem enquanto o app está aberto
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true
    })
})

export default function App() {
    const [isReady, setIsReady] = useState(false)
    const [fontsLoaded] = useFonts({
        Jost_400Regular,
        Jost_600SemiBold
    })

    useEffect(() => {
        Notifications.requestPermissionsAsync()
    }, [])

    useEffect(() => {
        const subscription = Notifications.addNotificationReceivedListener(
            async (notification) => {
                const data = notification.request.content.data
                    .plant as PlantProps
                console.log(data)
            }
        )

        return () => subscription.remove()
    }, [])

    useEffect(() => {
        async function prepareApp() {
            if (fontsLoaded) {
                // As fontes carregaram! Podemos esconder a splash feia do sistema...
                await SplashScreen.hideAsync()

                // ... e o React Native assume renderizando o <CustomSplash />.
                // Aqui você pode simular um tempo de carregamento ou buscar dados do banco
                setTimeout(() => {
                    setIsReady(true) // Depois de 2 segundos, libera o app principal
                }, 2000)
            }
        }

        prepareApp()
    }, [fontsLoaded])

    if (!fontsLoaded) {
        return null
    }

    if (!isReady) {
        return <CustomSplash />
    }

    return <Navigation />
}

// import React, { useEffect, useState } from 'react'
// import * as SplashScreen from 'expo-splash-screen'
// import * as Notifications from 'expo-notifications'

// import {
//     useFonts,
//     Jost_400Regular,
//     Jost_600SemiBold
// } from '@expo-google-fonts/jost'

// import { Navigation } from './src/routes/AppRoutes'
// import { CustomSplash } from './src/pages/CustomSplash'
// import type { PlantProps } from './src/@types/interfaces'

// SplashScreen.hideAsync()

// export default function App() {
//     const [isReady, setIsReady] = useState(false)
//     const [fontsLoaded] = useFonts({
//         Jost_400Regular,
//         Jost_600SemiBold
//     })

//     useEffect(() => {
//         const subscription = Notifications.addNotificationReceivedListener(
//             async (notification) => {
//                 const data = notification.request.content.data
//                     .plant as PlantProps
//                 console.log(data)
//             }
//         )

//         return () => subscription.remove()
//     }, [])

//     useEffect(() => {
//         async function prepareApp() {
//             if (fontsLoaded) {
//                 // As fontes carregaram! Podemos esconder a splash feia do sistema...
//                 await SplashScreen.hideAsync()

//                 // ... e o React Native assume renderizando o <CustomSplash />.
//                 // Aqui você pode simular um tempo de carregamento ou buscar dados do banco
//                 setTimeout(() => {
//                     setIsReady(true) // Depois de 2 segundos, libera o app principal
//                 }, 2000)
//             }
//         }

//         prepareApp()
//     }, [fontsLoaded])

//     if (!fontsLoaded) {
//         return null
//     }

//     if (!isReady) {
//         return <CustomSplash />
//     }

//     return <Navigation />
// }
