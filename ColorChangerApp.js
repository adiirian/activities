import React, { useState } from 'react';
import { View, Button, Text, StyleSheet, StatusBar } from 'react-native';

const ColorChangerApp = () => {
    const [backgroundColor, setBackgroundColor] = useState('white'); 
    const containerStyle = { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor 
    };

    return (
        <View style={containerStyle}>
            <Text style={styles.title}>Color Changer App</Text>
            <StatusBar backgroundColor={backgroundColor} barStyle="dark-content" />
            <View style={styles.buttonContainer}>
                <Button title="White" onPress={() => setBackgroundColor('white')} />
            </View>
            <View style={styles.buttonContainer}>
                <Button title="Light Blue" onPress={() => setBackgroundColor('lightblue')} />
            </View>
            <View style={styles.buttonContainer}>
                <Button title="Light Green" onPress={() => setBackgroundColor('lightgreen')} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        fontWeight: 'bold',
    },
    buttonContainer: {
        marginVertical: 5,
        width: '80%',
    },
});

export default ColorChangerApp;
