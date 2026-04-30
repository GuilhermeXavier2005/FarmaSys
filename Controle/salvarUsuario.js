import AsyncStorage from '@react-native-async-storage/async-storage'
import firebase from '../config/configuracoes'

async function salvarUsuario(objetoUsuario){
    firebase.database().ref('/usuarios').push({
        nome: objetoUsuario.nome,
        senha: objetoUsuario.senha,
        contato: objetoUsuario.contato,
        idade: objetoUsuario.idade
      })
      alert("item salvo")
}
export default salvarUsuario