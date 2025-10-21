import { View, Text, Button } from 'react-native'
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
    const navigation = useNavigation();
    return (
        <View style={{backgroundColor: '#b2c222', flex:1, justifyContent: 'center', alignItems: 'center'}}>
            <Text>Home Screen</Text>
            {/* Navega a DetailHome dentro del mismo Stack */}
            <Button title="Go Details" onPress={() => navigation.navigate("DetailHome")} />
        </View>
    )
}