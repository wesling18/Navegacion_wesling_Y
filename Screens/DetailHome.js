import { View, Text, Button } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function DetailHome({ route }) {
    const navigation = useNavigation();
    const handleGoAnotherDetail = () => {
        const parentNavigatorType = navigation.getParent()?.getId();

        if (parentNavigatorType === 'DrawerNavigator') {
            navigation.navigate("OtroDetalle");
        } else {
            navigation.navigate("AnotherHome");
        }
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>DetailHome</Text>
            <Button title="Go Another Detail" onPress={handleGoAnotherDetail} />
        </View>
    );
}