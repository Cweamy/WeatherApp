import {
    Text,
    ScrollView,
    SafeAreaView,
    StatusBar,
    Alert,
    RefreshControl
} from "react-native";

import {LinearGradient} from 'expo-linear-gradient';
import Header from "../components/Header";
import { styles } from "../Styles/globalStyles";

export default function WeatherScreen() {
    return (
        <LinearGradient colors={['#00c6ff', '#0072ff']} style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <StatusBar barStyle="light-content" />
                <Header onLocationPress={() => Alert.alert('Location button pressed')} loading={false} />
            </SafeAreaView>
        </LinearGradient>
    )
}