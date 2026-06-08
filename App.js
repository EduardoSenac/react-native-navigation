import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';

const Stack = createNativeStackNavigator();

function LoginScreens( {navigation}){

  const [email, setemail] = useState('')
  const [senha, setsenha] = useState('')

  return(
    <View style={styles.container}>
      <Text style={styles.titulo}>tela de login</Text>
      <TextInput placeholder="Digite seu e-mail" value={email} onChangeText={setemail} keyboardType="email-address" style={styles.input}></TextInput>
      <TextInput placeholder="Digite sua senha" value={senha} onChangeText={setsenha} secureTextEntry style={styles.input}></TextInput>
      <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.botao}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  )
}

function HomeScreen({navigation}){
  return(
    <View style={styles.container}>
      <Text style={styles.titulo}>Home page</Text>
    </View>
  )
}

export default function App() {
  return (
    <NavigationContainer style={styles.container}>
      <Stack.Navigator style={styles.container}>
        <Stack.Screen name='Login' component={LoginScreens} style={styles.titulo}/>
        <Stack.Screen name='Home' component={HomeScreen} style={styles.titulo}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      padding: 20,
      backgroundColor: '#f5f5f5',
    },
    titulo: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 20,
      textAlign: 'center',
    },
    input: {
      backgroundColor: '#fff',
      padding: 15,
      borderRadius: 8,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: '#ddd',
    },
    botao: {
      backgroundColor: '#007AFF',
      padding: 15,
      borderRadius: 8,
      alignItems: 'center',
    },
    botaoTexto: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
});
