import AsyncStorage from '@react-native-async-storage/async-storage'
import firebase from '../config/configuracoes'

let IdGerados = []
function ordenarArray(arr, idUsuario){
  
  if(buscarId(arr, idUsuario)){
    let j,chave,i
    for(j=1;j<arr.length-1;j++){
      chave = arr[j]
      i=j-1
      while(i>=0&&arr[i]>chave){
        arr[i+1]=arr[i]
        i=i-1
      }
      arr[i+1]=chave
    }
    return true
  }
  return false
}

function buscarId(arr, id){
  var externo
  for(externo=0;externo<arr.length;externo++){
    if(id==arr[externo]){
      alert("ID já criado")
      return false
    }
  }
  return true
}


function hashId(){
  let numIdUsuario = Math.floor(Math.random()*199) //limita a 199 usuarios
  //guarda todos ID gerados localmente
  if(ordenarArray(IdGerados, numIdUsuario)){
    IdGerados.push(numIdUsuario)
  }
  return numIdUsuario
}

async function salvarUsuario(objetoUsuario){
  try{
    firebase.database().ref('/usuarios').push({
      nome: objetoUsuario.nome,
      senha: objetoUsuario.senha,
      contato: objetoUsuario.contato,
      idade: objetoUsuario.idade,
      saldo: parseFloat(0),
      identificador: hashId()
    })
    alert("item salvo")
  }catch(error){
    alert(error)
  }
    
}
export default salvarUsuario