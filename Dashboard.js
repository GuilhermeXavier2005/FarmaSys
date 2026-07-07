import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import React, {useState, useEffect} from 'react';
import { RadioButton } from 'react-native-paper';
var estiloTela = "claro"
import Atualizar from './Controle/AtualizarSaldo'
import { Image, Vibration, Modal, TextInput } from 'react-native';
import salvarCompra from './Controle/salvarRemedio'
import buscarEspecificoCarrinho from './Controle/procurarCarrinho'
import removerProduto from './Controle/removerProduto'
import { estilos, styles, styles2 } from './Visual/Estilo';
import pagamento from './Controle/pagamento'
import buscarEspecifico from './Controle/ProcurarUsuNome'
import AtualizarDados from './Controle/AtualizarDados'

const Stack = createStackNavigator();
function RotasPilhas({route}){
  return(
      <Stack.Navigator>
        <Stack.Screen name="Principal" component={TelaPrincipal} initialParams={{
          nome: route.params.nome,
          senha: route.params.senha,
          saldo: route.params.saldo,
          id: route.params.identificador
          }} 
 options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Saldos" component={Saldos}  options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Estoque" component={Estoque}  options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Estabelecimentos" component={Estabelecimentos} options={{ headerShown: false }} ></Stack.Screen>
        <Stack.Screen name="Carrinho" component={Carrinho} options={{ headerShown: false }} ></Stack.Screen>
      </Stack.Navigator>
  )
    
}

function Estoque({route}){
  const [nome, setNome] = React.useState("")
  const [imagem, setImagem] = React.useState("")
  const [preco, setPreco] = React.useState(0)
  const [modalVisivel, setModalVisivel] = React.useState(false)
  const [quantidade, setQuantidade] = React.useState("")
return (
    <ScrollView style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}}>

    <View style={[styles.header,{ backgroundColor: estilos[estiloTela].fundo }]}>
        <View style={{ backgroundColor: estilos[estiloTela].fundo }}>
          <Text style={styles.titulo}>Estoque FarmaSys</Text>
          <Text style={styles.subtitulo}>
            Clique para adicionar ao carrinho
          </Text>
        </View>

      <View style={styles.grid}>
        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{
          setNome("tylenol")
          setPreco(19.90)
          setImagem('./Imagens/tylenol.png')
          setModalVisivel(true)
        }}>
          <Image source={require('./Imagens/tylenol.png')} style={styles.imagem}/>
          <Text style={styles.nome}>Tylenol</Text>
          <Text style={styles.descricao}>
            Analgésico e antitérmico - 19,90
          </Text>
        </TouchableOpacity>


        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{
          setNome("dipirona")
          setPreco(15.50)
          setImagem('./Imagens/dipirona.webp')
          setModalVisivel(true)
        }}>
          <Image source={require('./Imagens/dipirona.webp')} style={styles.imagem}/>
          <Text style={styles.nome}>Dipirona</Text>
          <Text style={styles.descricao}>
            Anti-inflamatório - 15,50
          </Text>
        </TouchableOpacity>


        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{
          setNome("luftal")
          setPreco(15.00)
          setImagem('./Imagens/luftal.webp')
          setModalVisivel(true)
        }}>
          <Image source={require('./Imagens/luftal.webp')} style={styles.imagem}/>
          <Text style={styles.nome}>Luftal</Text>
          <Text style={styles.descricao}>
            Antibiótico - 15,00
          </Text>
        </TouchableOpacity>


        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{
          setNome("paracetamol")
          setPreco(21.50)
          setImagem('./Imagens/paracetamol.webp')
          setModalVisivel(true)
        }}>
          <Image source={require('./Imagens/paracetamol.webp')} style={styles.imagem}/>
          <Text style={styles.nome}>Paracetamol</Text>
          <Text style={styles.descricao}>
            Suplemento vitamínico - 21,50
          </Text>
        </TouchableOpacity>
      </View>

    </View>

    <Modal visible={modalVisivel} transparent={true} animationType="fade">
  <View style={styles.overlay}>
    <View style={styles.modal}>
      <Text style={styles.titulo}>Quantidade</Text>

      <TextInput placeholder="Digite a quantidade" keyboardType="numeric" value={quantidade} onChangeText={setQuantidade} style={styles.input}/>

      <TouchableOpacity style={styles.botao} onPress={() => {
          const numero = parseFloat(quantidade)
          if(!isNaN(numero) && numero > 0){
            salvarCompra(nome,preco, route.params.idUsuario,numero,imagem)
            setModalVisivel(false)
          }else{
            alert("Digite uma quantidade válida")
          }
        }}>
        <Text style={styles.cardCashText}>Confirmar</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.botao} onPress={() => setModalVisivel(false)}>
        <Text style={styles.cardCashText}>Fechar</Text>
      </TouchableOpacity>
    </View>

  </View>

</Modal>
    </ScrollView>
  )
}

function Estabelecimentos(){
  return(
    <ScrollView style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}}>
      <View style={[styles2.container,{ backgroundColor: estilos[estiloTela].fundo }]}>

  <Text style={[styles2.titulo,{ color: estilos[estiloTela].primaria }]}>Farmácias Próximas
  </Text>
  <View style={[styles2.card,{ backgroundColor: estilos[estiloTela].card }]}>

    <View style={styles2.item}>
      <Image source={require('./Imagens/farguararape.jpeg')}style={styles.imagem}/>
      <View style={styles.info}>
        <Text style={[styles.nome,{ color: estilos[estiloTela].texto }]}>Farma Center</Text>
        <Text style={styles.descricao}>Aberta • 350m</Text>
        <Text style={styles.descricao}>R. das Acácias 417 - São Paulo - SP</Text>
      </View>
    </View>
  </View>

  <View style={[styles2.card,{backgroundColor: estilos[estiloTela].card, marginTop: 15}]}>
    <View style={styles2.item}>

      <Image source={require('./Imagens/fartacaruna.jpg')} style={styles.imagem}/>

      <View style={styles.info}>
        <Text style={[styles.nome,{ color: estilos[estiloTela].texto }]}>Drogaria Saúde</Text>
        <Text style={styles.descricao}>Aberta • 1,2km</Text>
        <Text style={styles.descricao}>Av. Florença 1289 - São Paulo - SP</Text>
      </View>
    </View>
  </View>

</View>
    </ScrollView>
  )
  
}

function Carrinho({route}){
  const [produtos, setProdutos] = React.useState([])

  React.useEffect(() => {

  async function carregarCarrinho() {
      const dados = await buscarEspecificoCarrinho(route.params.id)
      if(dados){
         setProdutos(dados)
      }
   }
   carregarCarrinho()
  }, [])

  const total = produtos.reduce((acc, item) => {
      return acc + (item.preco * item.quantidade)
    }, 0)

  function removerItem(index, id) {
    try {
      removerProduto(id)
      setProdutos(prev => {
      let novoCarrinho = [...prev]
      novoCarrinho.splice(index, 1)
      return novoCarrinho
      })
   }
   catch(error) {
      alert(error)
    }
  }

  return(
    <ScrollView
      style={{flex: 1, backgroundColor: estilos[estiloTela].fundo}} contentContainerStyle={{padding: 20}}>
      <Text
        style={[styles.titulo,{color: estilos[estiloTela].primaria}]}>Meu Carrinho
      </Text>

      <Text style={[styles.subtitulo, {color: estilos[estiloTela].texto}]}>
        Produtos adicionados
      </Text>
      {produtos.length<=0?
        <View style={{backgroundColor: estilos[estiloTela].card, borderRadius: 20, padding: 30, justifyContent: 'center', alignItems: 'center', marginTop: 20}}>

          <Ionicons name="cart-outline" size={60} color={estilos[estiloTela].primaria}/>
          <Text style={{marginTop: 15, fontSize: 18, fontWeight: '700', color: estilos[estiloTela].texto}}>
            Carrinho vazio
          </Text>

          <Text style={{marginTop: 5,color: '#7F8C8D',textAlign: 'center'}}>
            Adicione medicamentos ao carrinho
          </Text>
        </View>
        :
        produtos.map((item, index) => (
          <View key={index} style={{flexDirection: 'row', alignItems: 'center', backgroundColor: estilos[estiloTela].card, borderRadius: 20, padding: 15, marginBottom: 15, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 4}}>

            <Image source={require(item.imagem)} style={{width: 75, height: 75, resizeMode: 'contain'}}/>

            <View style={{flex: 1, marginLeft: 15}}>
              <Text style={{fontSize: 18, fontWeight: '700', color: estilos[estiloTela].texto}}>
                {item.nomeProduto}
              </Text>

              <Text style={{marginTop: 4, color: '#7F8C8D'}}>
                Quantidade: {item.quantidade}
              </Text>

              <Text style={{marginTop: 6, fontSize: 16, fontWeight: '700', color: estilos[estiloTela].primaria}}>
                R$ {(item.preco * item.quantidade).toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity onPress={()=>{removerItem(index, item.identificadorProduto)}}
              style={{width: 42, height: 42, borderRadius: 14, backgroundColor: '#E74C3C', justifyContent: 'center', alignItems: 'center'}}>

              <Ionicons name="trash-outline" size={22} color="#FFF"/>
            </TouchableOpacity>
          </View>
        ))
      }{
        produtos.length > 0 &&
        <View style={{backgroundColor: estilos[estiloTela].card, borderRadius: 22, padding: 20, marginTop: 10, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 4}}>

          <Text style={{fontSize: 18, fontWeight: '700', color: estilos[estiloTela].texto}}>
            Resumo do Pedido
          </Text>

          <Text style={{marginTop: 15, fontSize: 30, fontWeight: 'bold', color: estilos[estiloTela].secundario}}>
            R$ {total.toFixed(2)}
          </Text>

          <TouchableOpacity style={{backgroundColor: estilos[estiloTela].primaria, height: 55, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: 20}} onPress={async()=>{
            let custoTotal = parseFloat(total), saldoTotal = parseFloat(route.params.saldo)
            let saldoRestante = saldoTotal-custoTotal
            if(saldoRestante>=0){
              await Atualizar(route.params.nome, route.params.senha, route.params.id, parseFloat(-custoTotal))
              pagamento(route.params.id)
            }
          }}>

            <Text style={{color: '#FFF', fontSize: 17, fontWeight: '700'}}>
              Finalizar Compra
            </Text>
          </TouchableOpacity>
        </View>
      }
    </ScrollView>
  )
}


function Saldos({route}){
  const [modalVisivel, setModalVisivel] = React.useState(false)
  const [saldo, setSaldo] = React.useState("")
  const [valor, setValor] = React.useState("")
    useEffect(() => {
        async function carregar(){
            const dados = await buscarEspecifico(route.params.nome, route.params.senha);
            setSaldo(dados[0].saldo);
        }
        carregar();
    }, []);
  return(
    <ScrollView style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}}>
      <View style={styles2.container,[{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto, justifyContent:'center', alignItems:'center'}]}>
        <View style={[styles.cardCash,{ backgroundColor: estilos[estiloTela].card}]}>
            <Text style={{color: estilos[estiloTela].texto}, styles.titulo}> Seus saldos</Text>
          
            <TouchableOpacity style={styles.cardCash} onPress={() => {
                setModalVisivel(true)
            }}>
            <Ionicons name="cash-outline" size={32} color="#FFFFFF"/>
            <Text style={styles.cardCashText}>Adicionar crédito</Text>
            </TouchableOpacity>
            <Text style={[styles.cardTexto, { color: estilos[estiloTela].texto}]}>seu saldo atual R$: {parseFloat(saldo).toFixed(2)}</Text>
        </View>
      </View>

      <Modal visible={modalVisivel} transparent={true} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.titulo}>Adicionar saldo</Text>

            <TextInput placeholder="Digite o valor" keyboardType="numeric" onChangeText={(key)=>{setValor(key)}} value={valor} style={styles.input}/>

            <TouchableOpacity style={styles.botao} onPress={() => {
              const numero = parseFloat(valor)
              if(!isNaN(numero) && numero > 0){
                Atualizar(route.params.nome, route.params.senha, route.params.id, numero)
                setModalVisivel(false)
                setSaldo("")
              }else{
                alert("Digite um valor válido")
              }
            }}>
              <Text style={styles.cardCashText}>Confirmar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.botao} onPress={() => setModalVisivel(false)}>
              <Text style={styles.cardCashText}>Fechar</Text>
            </TouchableOpacity>
          </View>

        </View>

      </Modal>
    </ScrollView>
  )
}

function TelaPrincipal({route, navigation}){
  return(
    <ScrollView contentContainerStyle={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto, flex:1}}>
      <Text style={styles.titulo}>FarmaSys</Text>
      <Text style={styles.subtitulo}>Bem-vindo ao painel da farmácia</Text>

            
      <View style={{backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto}, styles.grid}>
        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{
          navigation.navigate("Estoque", {
          idUsuario: route.params.id
        })}}>
          <Image source={require('./Imagens/remedios.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={[styles.cardTexto, { color: estilos[estiloTela].texto}]}>Estoque</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{navigation.navigate("Carrinho",
        {
          nome: route.params.nome,
          senha: route.params.senha,
          id: route.params.id,
          saldo: route.params.saldo
        })}}>
          <Image source={require('./Imagens/kart.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={[styles.cardTexto, { color: estilos[estiloTela].texto}]}>Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{navigation.navigate("Estabelecimentos")}}>
          <Image source={require('./Imagens/pharmacy.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={[styles.cardTexto, { color: estilos[estiloTela].texto}]}>Farmácias</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, {backgroundColor:estilos[estiloTela].card, color: estilos[estiloTela].texto}]} onPress={()=>{
          navigation.navigate("Saldos", {
          nome: route.params.nome,
          senha: route.params.senha,
          id: route.params.id,
          saldo: route.params.saldo
          })}}>
          <Image source={require('./Imagens/cash.png')} style={{width: 50, height: 50, resizeMode: 'contain'}}/>
          <Text style={[styles.cardTexto, { color: estilos[estiloTela].texto}]}>Dinheiro</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

function Visual() {
  const [tema, setTema] = React.useState(estiloTela);
  const [som, setSom] = React.useState("som");

  return (
    <View style={[styles2.container, { backgroundColor: estilos[tema].fundo }]}>
      
      <View style={[styles2.card, { backgroundColor: estilos[tema].fundo }]} >
        <Text style={[styles2.titulo, { color: estilos[tema].primaria }]}>
          Aparência
        </Text>

        <Text style={[styles.subtitulo, { color: estilos[tema].texto }]}>
          Escolha o tema do aplicativo
        </Text>

        <RadioButton.Group
          onValueChange={(value) => {setTema(value)
          estiloTela = value}}
          value={tema}
        >

          <View style={styles.opcao}>
            <Text style={[styles.texto, { color: estilos[tema].texto }]}>
              Tema Claro
            </Text>
            <RadioButton value="claro" color="#2D9CDB" />
          </View>

          <View style={styles.opcao}>
            <Text style={[styles.texto, { color: estilos[tema].texto }]}>
              Tema Escuro
            </Text>
            <RadioButton value="escuro" color="#2D9CDB" />
          </View>

        </RadioButton.Group>

        <TouchableOpacity style={styles.botao}
          onPress={()=>{
            if(som == "som"){
              setSom("s/som")
            }
            else if(som == "s/som"){
              setSom("vibrar")
              Vibration.vibrate(300, false)
            }
            else{
              setSom("som")
            }
          }}
        >
          <Text style={[{ color:'#FFFFFF' }, styles.cardCashText]} value={som}>{som}</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

function MeusDados({route, navigation}){
  const [modalVisivel, setModalVisivel] = React.useState(false)
  const [usuario, setUsuario] = React.useState();
  const [novoDado, setNovoDado] = React.useState();
  const [opcao, setOpcao] = useState("");

    useEffect(() => {
        async function carregar(){
            const dados = await buscarEspecifico(route.params.nome, route.params.senha);
            setUsuario(dados[0]);
        }
        carregar();
    }, []);
    try{
    if(usuario){
        return(
        <ScrollView style={styles2.container, {backgroundColor:estilos[estiloTela].fundo, color: estilos[estiloTela].texto, flex:1}}>
          
          <Text style={{color: estilos[estiloTela].texto},styles.titulo}>Seus Dados</Text>

          <View style={styles2.card}>

            <View style={styles2.item}>
              <Ionicons name="person-outline" size={22} color="#2D9CDB" />
              <Text style={styles2.label}>Nome</Text>
              <Text style={styles2.valor}>{usuario.nome}</Text>
            </View>

            <View style={styles2.item}>
              <Ionicons name="lock-closed-outline" size={22} color="#2D9CDB" />
              <Text style={styles2.label}>Senha</Text>
              <Text style={styles2.valor}>{usuario.senha}</Text>{/*configure uma função de exibir senha depois*/}
            </View>

            <View style={styles2.item}>
              <Ionicons name="call-outline" size={22} color="#2D9CDB" />
              <Text style={styles2.label}>Contato</Text>
              <Text style={styles2.valor}>{usuario.contato}</Text>
            </View>

            <View style={styles2.item}>
              <Ionicons name="calendar-outline" size={22} color="#2D9CDB" />
              <Text style={styles2.label}>Idade</Text>
              <Text style={styles2.valor}>{usuario.idade}</Text>{/*configure uma data depois*/}
            </View>

            <View style={styles2.item}>
              <Ionicons name="cash-outline" size={22} color="#2D9CDB" />
              <Text style={styles2.label}>Saldo R$</Text>
              <Text style={styles2.valor}>{usuario.saldo.toFixed(2)}</Text>{/*configure uma data depois*/}
            </View>

            <TouchableOpacity style={styles.cardCash} onPress={()=>{
              setModalVisivel(true)
            }}>
              <Text style={{color:'#FFFFFF'},styles.cardCashText}>Atualizar meus dados</Text>
            </TouchableOpacity>
          </View>

          <Modal visible={modalVisivel} transparent={true} animationType="fade">
            <View style={styles.overlay}>
              <View style={styles.modal}>
                <Text style={styles.titulo}>Atualizar dados</Text>

                <View>
                  <RadioButton.Group onValueChange={(value) => setOpcao(value)} value={opcao}>
                    <RadioButton.Item label="Nome" value={1}/>
                    <RadioButton.Item label="Contato" value={2} />
                    <RadioButton.Item label="Idade" value={3} />
                  </RadioButton.Group>
                </View>

                <TextInput placeholder="Digite o novo dado atualizado" onChangeText={(valor)=>{
                  setNovoDado(valor)
                }} value={novoDado} style={styles.input}/>

                <TouchableOpacity style={styles.botao} onPress={()=>{
                  AtualizarDados(usuario.nome, novoDado, opcao, navigation)
                  setNovoDado("")
                }}>
                  <Text style={styles.cardCashText}>Atualizar</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.botao} onPress={() => setModalVisivel(false)}>
                  <Text style={styles.cardCashText}>Fechar</Text>
                </TouchableOpacity>
                <Text style={{textAlign:'center'}}><strong>Para atualizar a senha use o esqueci a senha</strong></Text>
              </View>

            </View>

          </Modal>

        </ScrollView>
      )
    }}catch(error){
      alert(error)
    }
    
}

const Drawer = createDrawerNavigator();
export default function Dashboard({route, navigation}) {
  return (
    <Drawer.Navigator initialRouteName="Home">
    <Drawer.Screen
  name="Home"
  component={RotasPilhas}
  listeners={({ navigation }) => ({
    drawerItemPress: (e) => {
      e.preventDefault();

      navigation.reset({index: 0,routes: [{name: 'Home', state: {routes: [{ name: 'Principal' }],},},],});},})}
      initialParams={{
      nome: route.params.nome,
      senha: route.params.senha,
      idade: route.params.idade,
      contato: route.params.contato,
      saldo: route.params.saldo,
      identificador: route.params.identificador}}
  />
    <Drawer.Screen name="Meus dados"   component={MeusDados} initialParams={{
          nome: route.params.nome,
          senha: route.params.senha
          }} />
    <Drawer.Screen name="Estilo"   component={Visual}/>
    <Drawer.Screen name="Sair"   component={()=>{
      navigation.reset({
              index: 0,
              routes: [{ name: 'Principal' }],});
    }}/>
    </Drawer.Navigator>
  );
}