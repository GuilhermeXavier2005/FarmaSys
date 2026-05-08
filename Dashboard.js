import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Button } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { RadioButton } from 'react-native-paper';
var estiloTela = "claro"
import Atualizar from './Controle/AtualizarSaldo'
import { Image, Vibration } from 'react-native';
import * as Updates from 'expo-updates';

const Stack = createStackNavigator();
function RotasPilhas({route}){
  return(
      <Stack.Navigator>
        <Stack.Screen name="Principal" component={TelaPrincipal} initialParams={{
          nome: route.params.nome,
          senha: route.params.senha,
          saldo: route.params.saldo,
          id: route.params.identificador
          }} 
 options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Saldos" component={Saldos} options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Estoque" component={Estoque} options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Estabelecimentos" component={Estabelecimentos} options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Carrinho" component={Carrinho} options={{ headerShown: false }} ></Stack.Screen>
      </Stack.Navigator>
  )
    
}

function Estoque({navigation}){
return (
    <ScrollView style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}}>

    <View style={styles.header}>
        <View>
          <Text style={styles.titulo}>Estoque FarmaSys</Text>
          <Text style={styles.subtitulo}>
            Clique para adicionar ao carrinho
          </Text>
        </View>

      <View style={styles.grid} onPress={()=>{
          Carrinho("tylenol")
        }}>
        <TouchableOpacity style={styles.card}>
          <Image source={require('./Imagens/tylenol.png')} style={styles.imagem}/>
          <Text style={styles.nome}>Tylenol</Text>
          <Text style={styles.descricao}>
            Analgésico e antitérmico - 19,90
          </Text>
        </TouchableOpacity>


        <TouchableOpacity style={styles.card} onPress={()=>{
          Carrinho("dipirona")
        }}>
          <Image source={require('./Imagens/dipirona.webp')} style={styles.imagem}/>
          <Text style={styles.nome}>Dipirona</Text>
          <Text style={styles.descricao}>
            Anti-inflamatório - 15,50
          </Text>
        </TouchableOpacity>


        <TouchableOpacity style={styles.card} onPress={()=>{
          Carrinho("luftal")
        }}>
          <Image source={require('./Imagens/luftal.webp')} style={styles.imagem}/>
          <Text style={styles.nome}>Luftal</Text>
          <Text style={styles.descricao}>
            Antibiótico - 15,00
          </Text>
        </TouchableOpacity>


        <TouchableOpacity style={styles.card} onPress={()=>{
          navigation.navigate("Carrinho", {
            produto: "paracetamol"
          })
        }}>
          <Image source={require('./Imagens/paracetamol.webp')} style={styles.imagem}/>
          <Text style={styles.nome}>Paracetamol</Text>
          <Text style={styles.descricao}>
            Suplemento vitamínico - 21,50
          </Text>
        </TouchableOpacity>
      </View>

    </View>
    </ScrollView>
  )
}

function Estabelecimentos(){
  return(
    <ScrollView style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}}>
      <View style={[styles2.container,{ backgroundColor: estilos[estiloTela].fundo }]}>

  <Text style={[styles2.titulo,{ color: estilos[estiloTela].primaria }]}>Farmácias Próximas
  </Text>
  <View style={[styles2.card,{ backgroundColor: estilos[estiloTela].card }]}>

    <View style={styles2.item}>
      <Image source={require('./Imagens/farguararape.jpeg')}style={styles.imagem}/>
      <View style={styles.info}>
        <Text style={[styles.nome,{ color: estilos[estiloTela].texto }]}>Farma Center</Text>
        <Text style={styles.descricao}>Aberta • 350m</Text>
        <Text style={styles.descricao}>R. das Acácias 417 - São Paulo - SP</Text>
      </View>
    </View>
  </View>

  <View style={[styles2.card,{backgroundColor: estilos[estiloTela].card, marginTop: 15}]}>
    <View style={styles2.item}>

      <Image source={require('./Imagens/fartacaruna.jpg')} style={styles.imagem}/>

      <View style={styles.info}>
        <Text style={[styles.nome,{ color: estilos[estiloTela].texto }]}>Drogaria Saúde</Text>
        <Text style={styles.descricao}>Aberta • 1,2km</Text>
        <Text style={styles.descricao}>Av. Florença 1289 - São Paulo - SP</Text>
      </View>
    </View>
  </View>

</View>
    </ScrollView>
  )
  
}

function Carrinho({route}){
  let produtoAdicionado = route.params==undefined?"nenhum produto adicionado":route.params.produto
  return(
    <ScrollView style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}}>
      <Text style={{color: estilos[estiloTela].texto}, styles.titulo}>Área de carrinho</Text>
      {produtoAdicionado}
    </ScrollView>
  )
}


function Saldos({route}){
  return(
    <ScrollView style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}}>
     <Text style={{color: estilos[estiloTela].texto}, styles.titulo}> Seus saldos</Text>

     <View style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto, justifyContent:'center', alignItems:'center'}, styles2.card}>
          
          <TouchableOpacity style={styles.cardCash} onPress={()=>{
              Atualizar(route.params.nome, route.params.senha, route.params.id, 20)
            }}>
            <Ionicons name="cash-outline" size={32} color="#FFFFFF"/>
            <Text style={styles.cardCashText}>Adicionar crédito</Text>
          </TouchableOpacity>
          <Text style={styles.cardTexto}>seu saldo atual R$: {parseFloat(route.params.saldo)}</Text>
        </View>
    </ScrollView>
  )
}

function TelaPrincipal({route, navigation}){
  return(
    <ScrollView contentContainerStyle={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto, flex:1}}>
      <Text style={styles.titulo}>FarmaSys</Text>
      <Text style={styles.subtitulo}>Bem-vindo ao painel da farmácia</Text>

            
      <View style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}, styles.grid}>
        <TouchableOpacity style={styles.card} onPress={()=>{navigation.navigate("Estoque")}}>
          <Image source={require('./Imagens/remedios.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={styles.cardTexto}>Estoque</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={()=>{navigation.navigate("Carrinho")}}>
          <Image source={require('./Imagens/kart.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={styles.cardTexto}>Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={()=>{navigation.navigate("Estabelecimentos")}}>
          <Image source={require('./Imagens/pharmacy.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={styles.cardTexto}>Farmácias</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={()=>{
          navigation.navigate("Saldos", {
          nome: route.params.nome,
          senha: route.params.senha,
          id: route.params.id,
          saldo: route.params.saldo
          })}}>
          <Image source={require('./Imagens/cash.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={styles.cardTexto}>Dinheiro</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

function Visual() {
  const [tema, setTema] = React.useState(estiloTela);
  const [som, setSom] = React.useState("som");

  return (
    <View style={[styles2.container, { backgroundColor: estilos[tema].fundo }]}>
      
      <View style={[styles2.card, { backgroundColor: estilos[tema].fundo }]} >
        <Text style={[styles2.titulo, { color: estilos[tema].primaria }]}>
          Aparência
        </Text>

        <Text style={[styles.subtitulo, { color: estilos[tema].texto }]}>
          Escolha o tema do aplicativo
        </Text>

        <RadioButton.Group
          onValueChange={(value) => {setTema(value)
          estiloTela = value}}
          value={tema}
        >

          <View style={styles.opcao}>
            <Text style={[styles.texto, { color: estilos[tema].texto }]}>
              Tema Claro
            </Text>
            <RadioButton value="claro" color="#2D9CDB" />
          </View>

          <View style={styles.opcao}>
            <Text style={[styles.texto, { color: estilos[tema].texto }]}>
              Tema Escuro
            </Text>
            <RadioButton value="escuro" color="#2D9CDB" />
          </View>

        </RadioButton.Group>

        <TouchableOpacity style={styles.botao}
          onPress={()=>{
            if(som == "som"){
              setSom("s/som")
            }
            else if(som == "s/som"){
              setSom("vibrar")
              Vibration.vibrate(300, false)
            }
            else{
              setSom("som")
            }
          }}
        >
          <Text style={[{ color:'#FFFFFF' }, styles.cardCashText]} value={som}>{som}</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

function MeusDados({route, navigation}){
  
  return(
     <ScrollView style={styles2.container, {backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto, flex:1}}>
      
      <Text style={{color: estilos[estiloTela].texto},styles.titulo}>Seus Dados</Text>

      <View style={styles2.card}>

        <View style={styles2.item}>
          <Ionicons name="person-outline" size={22} color="#2D9CDB" />
          <Text style={styles2.label}>Nome</Text>
          <Text style={styles2.valor}>{route.params.nome}</Text>
        </View>

        <View style={styles2.item}>
          <Ionicons name="lock-closed-outline" size={22} color="#2D9CDB" />
          <Text style={styles2.label}>Senha</Text>
          <Text style={styles2.valor}>{route.params.senha}</Text>{/*configure uma função de exibir senha depois*/}
        </View>

        <View style={styles2.item}>
          <Ionicons name="call-outline" size={22} color="#2D9CDB" />
          <Text style={styles2.label}>Contato</Text>
          <Text style={styles2.valor}>{route.params.contato}</Text>
        </View>

        <View style={styles2.item}>
          <Ionicons name="calendar-outline" size={22} color="#2D9CDB" />
          <Text style={styles2.label}>Idade</Text>
          <Text style={styles2.valor}>{route.params.idade}</Text>{/*configure uma data depois*/}
        </View>

        <View style={styles2.item}>
          <Ionicons name="cash-outline" size={22} color="#2D9CDB" />
          <Text style={styles2.label}>Saldo R$</Text>
          <Text style={styles2.valor}>{route.params.saldo}</Text>{/*configure uma data depois*/}
        </View>

        <TouchableOpacity style={styles.cardCash} onPress={()=>{
          Updates.reloadAsync();
        }}>
          <Text style={{color:'#FFFFFF'},styles.cardCashText}>Atualizar dados e relogar</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  )
}

const Drawer = createDrawerNavigator();
export default function Dashboard({route}) {
  return (
    <Drawer.Navigator initialRouteName="Home">
    <Drawer.Screen
  name="Home"
  component={RotasPilhas}
  listeners={({ navigation }) => ({
    drawerItemPress: (e) => {
      e.preventDefault();

      navigation.reset({index: 0,routes: [{name: 'Home', state: {routes: [{ name: 'Principal' }],},},],});},})}
      initialParams={{
      nome: route.params.nome,
      senha: route.params.senha,
      idade: route.params.idade,
      contato: route.params.contato,
      saldo: route.params.saldo,
      identificador: route.params.identificador}}
  />
    <Drawer.Screen name="Meus dados"   component={MeusDados} initialParams={{
      nome: route.params.nome,
      senha: route.params.senha,
      idade: route.params.idade,
      contato: route.params.contato,
      saldo: route.params.saldo,
      id: route.params.identificador}}/>
    <Drawer.Screen name="Estilo"   component={Visual}/>
    </Drawer.Navigator>
  );
}

const estilos = {
  claro: {
    fundo: '#F4F8FB',
    card: '#FFFFFF',
    texto: '#2C3E50',
    primaria: '#2D9CDB',
    secundario: '#27AE60',
    borda: '#DDE5ED'
  },
  escuro: {
    fundo: '#121826',
    card: '#1E293B',
    texto: '#E5E7EB',
    primaria: '#2D9CDB',
    secundario: '#27AE60',
    borda: '#334155'
  }
};

const styles2 = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1F2937',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    elevation: 3, // Android
    shadowColor: '#000', // iOS
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 10,
  },

  label: {
    marginLeft: 10,
    fontSize: 14,
    color: '#6B7280',
    width: 100,
  },

  valor: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F8FB',
    padding: 20,
  },

  nome: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D9CDB',
    textAlign: 'center',
  },

  descricao: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
    justifyContent:'center',
    marginTop: 4,
  },

  botao: {
    backgroundColor: '#2D9CDB',
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '700',
    color: '#2D9CDB',
    textAlign: 'center',
    marginTop: 20,
  },

  subtitulo: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    marginBottom: 30,
  },

  info: {
    marginLeft: 7,
    justifyContent: 'center',
    textAlign:'center'
  },

  imagem: {
    width: 70,
    height: 70,
    marginBottom: 10,
    resizeMode: 'contain',
  },


  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '47%',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },

  cardCash: {
    width: '100%',
    backgroundColor: '#27AE60',
    borderRadius: 20,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardCashText:{
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  cardTexto: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  opcao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 8,
  },

  texto: {
    fontSize: 16,
    fontWeight: '500',
  },
});