import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';


export default function Header({ onLocationPress, loading }) {
    return (
        <View style={styles.container}>
            <Text style={styles.textStyle}>Weather App</Text>
        </View>
    );
}