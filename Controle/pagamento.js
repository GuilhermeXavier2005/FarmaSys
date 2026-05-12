import firebase from '../config/configuracoes'

async function pagamento(id){
  try{
    firebase.database().ref('/carrinho').orderByChild("identificadorComprador").equalTo(id).once('value', snapshot => {snapshot.forEach((filho)=>{
      firebase.database().ref('/carrinho').child(filho.key).remove();
    })})
    alert("pagamento aprovado")
  }catch(error){
    alert("erro ao atualizar "+error)
  }
}

export default pagamento