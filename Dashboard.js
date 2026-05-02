import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';


function RotasPilhas(){
  return(
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>FarmaSys</Text>
      <Text style={styles.subtitulo}>Bem-vindo ao painel da farmácia</Text>

      <View style={styles.grid}>
        <TouchableOpacity style={styles.card}>
          <Ionicons name="cube-outline" size={32} color="#2D9CDB" />
          <Text style={styles.cardTexto}>Estoque</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="cart-outline" size={32} color="#2D9CDB" />
          <Text style={styles.cardTexto}>Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="people-outline" size={32} color="#2D9CDB" />
          <Text style={styles.cardTexto}>Farmácias</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="document-text-outline" size={32} color="#2D9CDB" />
          <Text style={styles.cardTexto}>Dinheiro</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

function MeusDados({route}){
  
  return(
     <ScrollView style={styles2.container}>
      
      <Text style={styles2.titulo}>Seus Dados</Text>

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
          <Text style={styles2.label}>Saldo</Text>
          <Text style={styles2.valor}>{route.params.saldo}</Text>{/*configure uma data depois*/}
        </View>

      </View>

    </ScrollView>
  )
}

function Visual(){

}

const Drawer = createDrawerNavigator();
export default function Dashboard({route}) {
  return (
    <Drawer.Navigator initialRouteName="Home">
    <Drawer.Screen name="Home"   component={RotasPilhas} />
    <Drawer.Screen name="Meus dados"   component={MeusDados} initialParams={{
      nome: route.params.nome,
      senha: route.params.senha,
      idade: route.params.idade,
      contato: route.params.contato,
      saldo: route.params.saldo}}/>
    <Drawer.Screen name="Estilo"   component={Visual}/>
    </Drawer.Navigator>
  );
}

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

  cardTexto: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
});