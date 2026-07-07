import firebase from '../config/configuracoes'
import buscarEspecifico from '../Controle/ProcurarUsuNome'

async function AtualizarDados(usuario, novoDado, campo, navigation){
  if(verificarNumString(novoDado)){
    if(campo==2){
      try{
        let dadosUsuario = await buscarEspecifico(usuario, "")
        let novoSaldo = dadosUsuario[0].saldo
        let nomeUsuario = dadosUsuario[0].nome
        let senhaUsuario = dadosUsuario[0].senha
        let identificadorUsuario = dadosUsuario[0].identificador
        let idadeUsuario = dadosUsuario[0].idade
        let contatoUsuario = novoDado
        await remover(dadosUsuario[0].identificador)
        await salvarComNovosDados(nomeUsuario, senhaUsuario, contatoUsuario, idadeUsuario, identificadorUsuario, novoSaldo)
      }catch(error){
        alert(error)
      }
    }
    else if(campo==3){
      try{
        let dadosUsuario = await buscarEspecifico(usuario, "")
        let novoSaldo = dadosUsuario[0].saldo
        let nomeUsuario = dadosUsuario[0].nome
        let senhaUsuario = dadosUsuario[0].senha
        let identificadorUsuario = dadosUsuario[0].identificador
        let idadeUsuario = novoDado
        let contatoUsuario = dadosUsuario[0].contato
        await remover(dadosUsuario[0].identificador)
        await salvarComNovosDados(nomeUsuario, senhaUsuario, contatoUsuario, idadeUsuario, identificadorUsuario, novoSaldo)
      }catch(error){
        alert(error)
      }
    }
  }else{
    try{
        let dadosUsuario = await buscarEspecifico(usuario, "")
        let novoSaldo = dadosUsuario[0].saldo
        let nomeUsuario = novoDado
        let senhaUsuario = dadosUsuario[0].senha
        let identificadorUsuario = dadosUsuario[0].identificador
        let idadeUsuario = dadosUsuario[0].idade
        let contatoUsuario = dadosUsuario[0].contato
        await remover(dadosUsuario[0].identificador)
        await salvarComNovosDados(nomeUsuario, senhaUsuario, contatoUsuario, idadeUsuario, identificadorUsuario, novoSaldo)
        alert("faça login novamente")
        navigation.reset({index: 0, routes: [{ name: 'Principal' }],});
      }catch(error){
        alert(error)
      }
  }
}

function verificarNumString(valor){
  const numero = parseFloat(valor)
  if(!isNaN(numero) && numero > 0){
    return true
  }else{
    return false
  }
}

async function remover(id){
  try{
    return firebase.database().ref("usuarios").orderByChild("identificador").equalTo(parseInt(id)).once('value').then(snapshot => {
    let promessas = []
    snapshot.forEach((filho)=>{promessas.push(firebase.database().ref('/usuarios').child(filho.key).remove())})

    return Promise.all(promessas)})
  }catch(error){
    alert("erro ao atualizar "+error)
  }
}

async function salvarComNovosDados(nomeU,senhaU,contatoU,idadeU, identificadorU, saldoU){
  try{
    alert("Dados atualizados com sucesso")
    return firebase.database().ref('/usuarios').push({
    nome: nomeU,
    senha: senhaU,
    contato: contatoU,
    idade: idadeU,
    saldo: saldoU,
    identificador: identificadorU
  })
  }catch(error){
    alert("erro ao adicionar "+error)
  }
}

export default AtualizarDados