import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { useFonts, Archivo_400Regular, Archivo_500Medium, Archivo_600SemiBold, Archivo_700Bold } from '@expo-google-fonts/archivo'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import Routes from './src/routes'
import Loading from './src/components/Loading'
import CalculatorProvider from './src/contexts/CalculatorContext'
import AddressProvider from './src/contexts/AddressContext'

export default function App() {
    const [fontsLoaded] = useFonts({ Archivo_400Regular, Archivo_500Medium, Archivo_600SemiBold, Archivo_700Bold })

    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <CalculatorProvider>
                    <AddressProvider>
                        <StatusBar style="dark" backgroundColor="#fff" />

                        {fontsLoaded ? <Routes /> : <Loading />}
                    </AddressProvider>
                </CalculatorProvider>
            </NavigationContainer>
        </SafeAreaProvider>
    )
}
