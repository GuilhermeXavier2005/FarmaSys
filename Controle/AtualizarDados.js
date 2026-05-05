import buscarEspecifico from './ProcurarUsuNome'
import {db} from '../config/configuracoes'
import { doc, updateDoc } from 'firebase/firestore';
import { getDatabase, ref, update } from "firebase/database";

export default async function Atualizar(valor){
  try{
    const db = getDatabase()
    await update(ref(db, 'usuarios/57'), {saldo: valor})
    alert("dado atualizado")
  
  }catch(error){
    alert(error)
  }
   
}