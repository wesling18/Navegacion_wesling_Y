import { View, Text, Button } from 'react-native' // Importar Button
import React from 'react';
import { useNavigation } from '@react-navigation/native'; // Importar useNavigation

export default function Home() {
    const navigation = useNavigation(); // Hook para acceder a la navegación
    return (
        // CORRECCIÓN: El color '#lb2' no es válido. Se cambió a un color hexadecimal válido.
        <View style={{backgroundColor: '#b2c222', flex:1, justifyContent: 'center', alignItems: 'center'}}>
            <Text>Home</Text>
            {/* Botón de navegación */}
            <Button title="Go Details" onPress={() => navigation.navigate("DetailHome")} />
        </View>
    )
}