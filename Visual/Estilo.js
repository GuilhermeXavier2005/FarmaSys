import { StyleSheet } from 'react-native';

export const estilos = {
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

export const styles2 = StyleSheet.create({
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

export const styles = StyleSheet.create({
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
    padding: 10,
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
  overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
},

modal: {
  width: '85%',
  backgroundColor: '#FFF',
  borderRadius: 20,
  padding: 20,
},

input: {
  borderWidth: 1,
  borderColor: '#DDE5ED',
  borderRadius: 12,
  padding: 12,
  marginTop: 15,
},
});
