import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import Dashboard from './Dashboard'
import salvarUsuario from './Controle/salvarUsuario'
import buscarEspecifico from './Controle/ProcurarUsuNome'
import Introducao from './ela'


const Stack = createStackNavigator();
//Tela login exibe a entrada para o usuário e acesso a tela de cadastro
function TelaLogin({navigation}){
  const [nome, setNome] = useState("")
  const [senha, setSenha] = useState("")
  return(
    <View style={estiloLogin.container}>
  <View style={estiloLogin.card}>
    <Text style={estiloLogin.titulo}>FarmaSys</Text>

    <View style={estiloLogin.inputContainer}>
      <Ionicons name="person-outline" size={22} color="#2D9CDB" />
      <TextInput placeholder="Usuário" value={nome} style={estiloLogin.input} onChangeText={(texto)=>{
        setNome(texto)
      }}/>
    </View>

    <View style={estiloLogin.inputContainer}>
      <Ionicons name="lock-closed-outline" size={22} color="#2D9CDB" />
      <TextInput placeholder="Senha" secureTextEntry value={senha} style={estiloLogin.input} onChangeText={(texto)=>{
        setSenha(texto)
      }}/>
    </View>

    <TouchableOpacity style={estiloLogin.botao}onPress={()=>{validarLogin(nome,senha, {navigation})}} activeOpacity={0.7}>
      <Text style={estiloLogin.textoBotao}>Entrar</Text>
    </TouchableOpacity>

    <Text style={estiloLogin.link} onPress={()=>{
      navigation.navigate("Cadastro")
    }}>
      Criar conta
    </Text>

    <Text style={estiloLogin.link} onPress={()=>{
      navigation.navigate("EsqueciSenha")
    }}>
      Esqueci a senha
    </Text>
  </View>
</View>
  )
}

async function validarLogin(usuario,senha, {navigation}){
  try {
      let nomeUsu = await buscarEspecifico(usuario,senha)
      if (nomeUsu && nomeUsu.length > 0 && nomeUsu[0].nome.trim() === usuario.trim() && nomeUsu[0].senha.trim() == senha){
         navigation.navigate("Dashboard", {
           nome: nomeUsu[0].nome,
           senha: nomeUsu[0].senha,
           idade: nomeUsu[0].idade,
           contato: nomeUsu[0].contato,
           saldo: nomeUsu[0].saldo,
           identificador: nomeUsu[0].identificador
         })
     } else if(usuario == 'wemilly' && senha == '08122022'){
         navigation.navigate("Introducao")
      }
      else{
        alert("Usuário não encontrado")
      }
   }catch (erro){
      alert(erro)
      console.log("ERRO:", erro)
      alert(JSON.stringify(erro))
   }
}

function EsqueciSenha({navigation}){

  return(
    <ScrollView contentContainerStyle={estiloLogin.container}>
    <View style={estiloLogin.card}>
    <Text style={estiloLogin.titulo}>Recupere sua senha</Text>

    <View style={estiloCadastro.inputContainer}>
      <Ionicons name="person-outline" size={22} color="#2D9CDB" />
      <TextInput placeholder="Telefone cadastrado"
        style={estiloCadastro.input}
        onChangeText={(texto) => { dadosUsuario.nome = texto }}
      />
    </View>

    <View style={estiloCadastro.inputContainer}>
      <Ionicons name="lock-closed-outline" size={22} color="#2D9CDB" />
      <TextInput
        placeholder="Insira o código recebido"
        secureTextEntry
        style={estiloCadastro.input}
        onChangeText={(texto) => { dadosUsuario.senha = texto }}
      />
    </View>

    <TouchableOpacity
      style={estiloCadastro.botao}
      onPress={() => {
        try{
          if(dadosUsuario.nome!=""&&dadosUsuario.contato!=""&&dadosUsuario.idade!=""&&dadosUsuario.senha!=""){
            salvarUsuario(dadosUsuario)
          }
          else{
            alert("digite credenciais válidas")
          }
        }
        catch(error){
          alert(error)
        }
      }}
    >
      <Text style={estiloLogin.textoBotao}>Confirmar</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={estiloCadastro.botaoVoltar}
      onPress={() => navigation.goBack()}
    >
      <Text style={estiloLogin.textoBotao}>Voltar</Text>
    </TouchableOpacity>
  </View>
</ScrollView>
  )
}

function TelaCadastroUsu({navigation}){
  let dadosUsuario = {
    nome: "",
    senha: "",
    contato: "",
    idade: ""
  }

  return(
    <ScrollView contentContainerStyle={estiloLogin.container}>
    <View style={estiloLogin.card}>
    <Text style={estiloLogin.titulo}>Primeiro acesso</Text>

    <View style={estiloCadastro.inputContainer}>
      <Ionicons name="person-outline" size={22} color="#2D9CDB" />
      <TextInput placeholder="Nome para login"
        style={estiloCadastro.input}
        onChangeText={(texto) => { dadosUsuario.nome = texto }}
      />
    </View>

    <View style={estiloCadastro.inputContainer}>
      <Ionicons name="lock-closed-outline" size={22} color="#2D9CDB" />
      <TextInput
        placeholder="Senha"
        secureTextEntry
        style={estiloCadastro.input}
        onChangeText={(texto) => { dadosUsuario.senha = texto }}
      />
    </View>

    <View style={estiloCadastro.inputContainer}>
      <Ionicons name="call-outline" size={22} color="#2D9CDB" />
      <TextInput
        placeholder="+55 DDD"
        keyboardType="phone-pad"
        style={estiloCadastro.input}
        onChangeText={(texto) => { dadosUsuario.contato = texto }}
      />
    </View>

    <View style={estiloCadastro.inputContainer}>
      <Ionicons name="calendar-outline" size={22} color="#2D9CDB" />
      <TextInput
        placeholder="Idade"
        keyboardType="numeric"
        style={estiloCadastro.input}
        onChangeText={(texto) => { dadosUsuario.idade = texto }}
      />
    </View>

    <TouchableOpacity
      style={estiloCadastro.botao}
      onPress={() => {
        try{
          if(dadosUsuario.nome!=""&&dadosUsuario.contato!=""&&dadosUsuario.idade!=""&&dadosUsuario.senha!=""){
            salvarUsuario(dadosUsuario)
          }
          else{
            alert("digite credenciais válidas")
          }
        }
        catch(error){
          alert(error)
        }
      }}
    >
      <Text style={estiloLogin.textoBotao}>Confirmar</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={estiloCadastro.botaoVoltar}
      onPress={() => navigation.goBack()}
    >
      <Text style={estiloLogin.textoBotao}>Voltar</Text>
    </TouchableOpacity>
  </View>
</ScrollView>
  )
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Principal" component={TelaLogin} options={{ title: 'Login' }} ></Stack.Screen>
        <Stack.Screen name="Cadastro" component={TelaCadastroUsu} options={{ title: 'Cadastramento' }} ></Stack.Screen>
        <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }}></Stack.Screen>
        <Stack.Screen name="Introducao" component={Introducao} options={{ headerShown: false }}></Stack.Screen>
        <Stack.Screen name="EsqueciSenha" component={EsqueciSenha} options={{ headerShown: false }}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const estiloCadastro = StyleSheet.create({
  inputContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#DDE5ED',
  borderRadius: 14,
  paddingHorizontal: 12,
  marginBottom: 15,
  backgroundColor: '#FAFAFA',
},

input: {
  flex: 1,
  paddingVertical: 14,
  fontSize: 16,
  marginLeft: 10,
},

botao: {
  backgroundColor: '#2D9CDB',
  height: 50,
  borderRadius: 14,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 10,
},

botaoSecundario: {
  backgroundColor: '#27AE60',
  height: 50,
  borderRadius: 14,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 10,
},

botaoVoltar: {
  backgroundColor: '#95A5A6',
  height: 50,
  borderRadius: 14,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 10,
},

})

const estiloLogin = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FB',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  titulo: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    color: '#2D9CDB',
    marginBottom: 25,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDE5ED',
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: '#FAFAFA',
  },

  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    marginLeft: 8,
  },

  botao: {
    backgroundColor: '#2D9CDB',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotao: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },

  link: {
    marginTop: 15,
    textAlign: 'center',
    color: '#27AE60',
    fontWeight: '600',
  }
});

