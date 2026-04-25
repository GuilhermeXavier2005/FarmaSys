import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import Dashboard from './Dashboard'


const Stack = createStackNavigator();
//Tela login exibe a entrada para o usuário e acesso a tela de cadastro
function TelaLogin({navigation}){
  return(
    <View style={estiloLogin.card}>
      <View>
        <Text style={estiloLogin.titulo}>{"FarmaSys "}</Text>
        <Ionicons name="person-outline" size={24} color="red"/>
        <TextInput placeholder="usuario" style={estiloLogin.input}></TextInput>
        <Ionicons name="lock-closed" size={24} color="red"/>
        <TextInput placeholder="senha" style={estiloLogin.input}></TextInput>
          <View style={estiloLogin.botao}>
            <Button title="confirmar" sytle={estiloLogin.botao} onPress={()=>{
              navigation.navigate("Dashboard")
            }}></Button>
            <Button title="cadastre-se" sytle={estiloLogin.botao} onPress={()=>{navigation.navigate('Cadastro')}}></Button>
          </View>
      </View>
    </View>
  )
}

async function salvarUsuario(objetoUsuario){
  const perfil = { 
  }
}

function limparDados(){
}

function telaCadastroUsu({navigation}){
    const dadosUsuario = {
      nome: "",
      senha: "",
      contato: "",
      idade: ""
    }
  
  return(
    <View>
      <View style={estiloLogin.card}>
      <View>
        <Text style={estiloLogin.titulo}>{"Primeiro acesso "}</Text>
        <Ionicons name="person-outline" size={24} color="red"/>
        <TextInput onChange={limparDados()} value={dadosUsuario.nome}  placeholder="nome para login" style={estiloLogin.input}></TextInput>
        <Ionicons name="lock-open-outline" size={24} color="red"/>
        <TextInput name="senha" value={dadosUsuario.senha} placeholder="senha para login" style={estiloLogin.input}></TextInput>
        <Ionicons name="call-outline" size={24} color="red"/>
        <TextInput name="telefone" value={dadosUsuario.contato} placeholder="+55 DDD" inputMode="numeric" style={estiloLogin.input}></TextInput>
        <Ionicons name="home-outline" size={24} color="red"/>
        <TextInput name="idade" value={dadosUsuario.idade} placeholder="idade" inputMode="numeric" style={estiloLogin.input}></TextInput>
          <View style={estiloLogin.botao}>
            <Button title="confirmar" sytle={estiloLogin.botao} onPress={salvarUsuario()}></Button>
            <Button title="apagar tudo" sytle={estiloLogin.botao} onPress={limparDados()}></Button>
            <Button title="voltar" sytle={estiloLogin.botao} onPress={()=>{navigation.goBack()}}></Button>
          </View>
      </View>
    </View>
    </View>
  )
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Principal" component={TelaLogin} options={{ title: 'Login' }} ></Stack.Screen>
        <Stack.Screen name="Cadastro" component={telaCadastroUsu} options={{ title: 'Cadastramento' }} ></Stack.Screen>
        <Stack.Screen name="Dashboard" component={Dashboard} options={{ title: 'Dashboard' }} ></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


const estiloLogin = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
    padding: 20
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
    marginBottom: 20
  },

  subtitulo: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginBottom: 15
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'red',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    fontSize: 16
  },

  botao: {
    display:'flex',
    justifyContent:'space-between',
    flexDirection:'row',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center'
  },

  textoBotao: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor:'red',
    marginTop: 20,
    shadowOpacity: 0.1,
    shadowRadius: 8
  }
});


