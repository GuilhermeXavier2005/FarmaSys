import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Dashboard() {
  return (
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
          <Text style={styles.cardTexto}>Vendas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="people-outline" size={32} color="#2D9CDB" />
          <Text style={styles.cardTexto}>Clientes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Ionicons name="document-text-outline" size={32} color="#2D9CDB" />
          <Text style={styles.cardTexto}>Relatórios</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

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