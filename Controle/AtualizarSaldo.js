import buscarEspecifico from './ProcurarUsuNome'
import firebase from '../config/configuracoes'

export default async function Atualizar(nome, senha, id, valor){
  try{
    let dadosUsuario = await buscarEspecifico(nome,senha)
    let novoSaldo = dadosUsuario[0].saldo + valor
    let nomeUsuario = nome
    let senhaUsuario = senha
    let identificadorUsuario = id
    let idadeUsuario = dadosUsuario[0].idade
    let contatoUsuario = dadosUsuario[0].contato
    await remover(id)
    
      alert(novoSaldo + " " + nomeUsuario + " " + senhaUsuario + " " + identificadorUsuario + " "+ idadeUsuario + " " + contatoUsuario)
    await salvarComNovosDados(nomeUsuario, senhaUsuario, contatoUsuario, idadeUsuario, identificadorUsuario, novoSaldo)
  }catch(error){
    alert(error)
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
    return firebase.database().ref('/usuarios').push({
    nome: nomeU,
    senha: senhaU,
    contato: contatoU,
    idade: idadeU,
    saldo: parseFloat(saldoU),
    identificador: identificadorU
  })
  }catch(error){
    alert("erro ao adicionar "+error)
  }
}