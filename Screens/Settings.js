import { View, Text, Button } from 'react-native' // Importar Button
import React from 'react';
import { useNavigation } from '@react-navigation/native'; // Importar useNavigation

export default function Settings() {
  const navigation = useNavigation(); // Hook para acceder a la navegación
  return (
    <View style={{ backgroundColor: 'gray', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Settings</Text>
      {/* CORRECCIÓN: Para navegar a una pantalla en otro stack (anidado en otra pestaña),
          debemos especificar el nombre de la pantalla del Tab Navigator ('Home') 
          y luego la pantalla de destino dentro de su Stack ('DetailHome'). */}
      <Button title="Go Details" onPress={() => navigation.navigate("Home", { screen: "DetailHome" })} />
    </View>
  )
}
