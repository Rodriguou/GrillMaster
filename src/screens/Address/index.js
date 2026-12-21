import { ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import Header from '../../components/Header'
import StreetAddress from '../../components/StreetAddress'
import Host from '../../components/Host'
import AddressButton from '../../components/AddressButton'
import { styles } from './styles'

export default function Address() {
    return (
        <SafeAreaView style={styles.container}>
            <Header showMenu={false} />

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.forms}>
                    <StreetAddress />

                    <Host />
                </View>

                <AddressButton />
            </ScrollView>
        </SafeAreaView>
    )
}
