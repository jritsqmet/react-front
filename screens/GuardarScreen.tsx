import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'


export default function GuardarScreen() {

    const [id, setId] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [genre, setGenre] = useState('');
    const [platform, setPlatform] = useState('');


    return (
        <View style={styles.container}>

            <TextInput
                style={styles.input}
                placeholder="ID (opcional)"
                value={id}
                onChangeText={setId}
            />

            <TextInput
                style={styles.input}
                placeholder="* Título"
                value={title}
                onChangeText={setTitle}
            />

            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Descripción"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
            />

            <TextInput
                style={styles.input}
                placeholder="* Género (ej. Acción, RPG)"
                value={genre}
                onChangeText={setGenre}
            />

            <TextInput
                style={styles.input}
                placeholder="* Plataforma (ej. PC, PlayStation, Switch)"
                value={platform}
                onChangeText={setPlatform}
            />
            <View style={styles.buttonContainer}>
                <Button title="Guardar Videojuego" />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingVertical:90,
        backgroundColor: '#f9f9f9',
        justifyContent: 'center'
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 16,
        backgroundColor: '#fff',
    },
    textArea: {
        height: 100,
    },
    buttonContainer: {
        marginTop: 10,
    },
});