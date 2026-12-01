import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import ListaLivros from './src/screens/ListaLivros';
import FormLivro from './src/screens/FormLivro';
import { cores } from './src/tema';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: cores.petroleo },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: cores.fundo },
        }}
      >
        <Stack.Screen
          name="Lista"
          component={ListaLivros}
          options={{ title: 'Minha estante' }}
        />
        <Stack.Screen
          name="Form"
          component={FormLivro}
          options={({ route }) => ({
            title: route.params?.livro ? 'Editar livro' : 'Novo livro',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
