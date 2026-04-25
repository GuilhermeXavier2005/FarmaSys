import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

const Stack = createStackNavigator();
function DashboardPrincipal({navigation}){
  return(
    <View>
      <View>
        <Text>{"FarmaSys "}</Text>
        <Ionicons name="person-outline" size={24} color="red"/>
        <TextInput placeholder="usuario"></TextInput>
        <Ionicons name="lock-closed" size={24} color="red"/>
        <TextInput placeholder="senha"></TextInput>
          <View>
            <Button title="confirmar"></Button>
            <Button title="cadastre-se" onPress={()=>{navigation.navigate('Cadastro')}}></Button>
          </View>
      </View>
    </View>
  )
}

export default function Dashboard(){
  return (
    <View>
      <Stack.Navigator>
        <Stack.Screen name="Principal" component={DashboardPrincipal} options={{ title: 'Login' }} ></Stack.Screen>
      </Stack.Navigator>
    </View>
  );
}