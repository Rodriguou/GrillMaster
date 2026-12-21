import { useState } from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import Header from '../../components/Header'
import Calculator from '../../components/Calculator'
import Recipes from '../../components/Recipes'
import { styles } from './styles'

export default function Home() {
    const [selectedButton, setSelectedButton] = useState('calculator')

    const handleButtonPress = (button) => {
        setSelectedButton(button)
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header selectedButton={selectedButton} onPress={handleButtonPress} showMenu />

            {selectedButton === 'calculator' ? <Calculator /> : <Recipes />}
        </SafeAreaView>
    )
}
