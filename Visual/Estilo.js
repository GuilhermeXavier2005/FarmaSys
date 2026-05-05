
function Visual(){
  //const [checked, setChecked] = React.useState('claro');
  const [tema, setTema] = React.useState('claro');
  return(
    <View style={{
      flex: 1, 
      backgroundColor: estilos[tema].fundo,
      color: estilos[tema].texto
    }}>
    <RadioButton.Group onValueChange={value => setTema(value)} value={tema}>
      <Text style={{color: estilos[tema].texto}}>Claro</Text>
      <RadioButton.Item value="claro" />
      <Text style={{color: estilos[tema].texto}}>Escuro</Text>
      <RadioButton.Item value="escuro" />
    </RadioButton.Group>
    </View>
  )
}


const estilos = {
  claro: {
    fundo: '#FFFFFF',
    texto: '#000000',
  },
  escuro: {
    fundo: '#111827',
    texto: '#FFFFFF',
  }
};