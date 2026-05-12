import firebase from '../config/configuracoes'

async function removerProduto(id){
  try{
    firebase.database().ref('/carrinho').orderByChild("identificadorProduto").equalTo(id).once('value', snapshot => {snapshot.forEach((filho)=>{
      firebase.database().ref('/carrinho').child(filho.key).remove();
    })})
  }catch(error){
    alert("erro ao atualizar "+error)
  }
}

export default removerProduto