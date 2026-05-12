import firebase from '../config/configuracoes'

async function buscarEspecificoCarrinho(id){
  try{
    const snapshot = await firebase.database().ref("carrinho").orderByChild("identificadorComprador").equalTo(id).once('value')
      const data  = snapshot.val();
      return data?Object.values(data):[]
  }
  catch(error){
    throw error
  }
  
}

export default buscarEspecificoCarrinho