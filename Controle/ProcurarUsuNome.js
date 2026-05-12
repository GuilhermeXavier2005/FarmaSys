import firebase from '../config/configuracoes'

async function buscarEspecifico(usuario,senha){
  try{
    const snapshot = await firebase.database().ref("usuarios").orderByChild("nome").equalTo(usuario).once('value')
      const data  = snapshot.val();
      return data?Object.values(data):null
  }
  catch(error){
    throw error
  }
  
}

export default buscarEspecifico