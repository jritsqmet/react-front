import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import GuardarScreen from './screens/GuardarScreen';
import LeerScreen from './screens/LeerScreen';
import EliminarScreen from './screens/EliminarScreen';

export default function App() {
  return (
    <EliminarScreen/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
