import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function EliminarScreen() {

const [id, setid] = useState("")
    return(
  <View style={styles.container}>
  
    <TextInput
        style={styles.input}
        placeholder="ID (opcional)"
        value={id}
        onChangeText={(texto)=>setid(texto)}
    />
    <Button title='eliminar'/>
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
})