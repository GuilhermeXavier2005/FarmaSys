# 💬 FarmaSys - Gestão e Comércio de Medicamentos



<p align="center">
<a href="#tecnologias">tecnologias usadas📚</a>
<a href="#funcionalidades">como funciona?🎮</a>
<a href="#executar">como executar?🛠️</a>
<a href="#aprendizados">o que foi compreendido?🧠</a>
<a href="#imagens">imagens do projeto📸</a>
<a href="#futuro">o que melhorar?📝</a>
<a href="#atualizacoes">o que há de novo?💡</a>
</p>

O FARMASYS é uma plataforma digital integrada desenvolvida para modernizar o acesso de farmácias. O projeto de desenvolvimento da FARMASYS contempla a digitalização e o acesso universal de medicamentos e visa atender intuitivamente as necessidades de medicinais e a desburocratização de procedimentos de comercialização. É concebido em um âmbito digital do EXPO.dev a interface front-end até as DML do firebase - ainda assim utiliza-se bem mais o armazenamento local para algumas imagens - e permite interatividade do usuário e produto.
Foi requerido no desenvolvimento o cumprimento dos seguintes itens:
1. Funcionalidade Geral
2. Existência de no mínimo 6 telas distintas
3. Uso de navegação
4. Existência de imagens
5. Interface UX - App com visual claro e intuitivo
6. Armazenamento em banco de dados (CRUDs) - 
      Firebase em crud completo, ou seja, salvar, remover, atualizar e recuperar dados.
7. Uso de pelo menos um sensor ou atuador
8. Explicação e demonstração do código
9. Complexidade das funcionalidades

---

# tecnologias

- 🐍 React Native - Expo.dev
- 💻 Javascript - Linguaguem utilizada
- 💾 FIREBASE - banco de dados n/relacional para salvamento de estados
- 📚 Bibliotecas de navegação e responsividade para smartphones e usos em web

---

# funcionalidades

- Cadastro e login de usuários
- Interface simples com opções de acessibilidade a noturno ou claro
- inserir saldo e a compra de medicamentos
- Opções de som

---

# executar

1. Acesse o <a href="https://github.com/GuilhermeXavier2005/FarmaSys">link do projeto</a> e baixe o zip dos arquivos no seu computador.
2. Extraia os arquivos do github e crie um novo 'snack' no expo.dev
3. No novo 'snack' virá alguns arquivos padrões, exclua as duas pastas e o arquivo README.md (os outros dois arquivos App.js e package.json serão usados pois são padronizado e não há como excluir).
4. Importe os novos extraídos do seu computador, copie o código do arquivo App1.js para o App.js (o padrão do snack)
5. Exclua o App1.js e copie os pacotes escritos em pacotesJSON.txt para o arquivo packages.json original do snack, eles serão as dependencias para o farmaSys
6. também pode excluir index.js e app.json se houver. 
7. Para o funcionamento da aplicação deverá ser utilizado ou o aplicativo EXPO.dev ou o <a href="https://expo.dev/">web site</a>



> **Observação:** Atente-se para a sua versão mobile do expo.dev, esse projeto foi feito na versão 54.0.0 do expo e pode sofrer de algumas perdas de funcionalidades caso use outras versões

---

# imagens

![Screenshot](demonstracoes/imagem1.jpeg)
![Screenshot](demonstracoes/imagem2.png)
![Screenshot](demonstracoes/imagem3.jpg)

<a href="https://www.youtube.com/watch?v=mxD23oAJISQ">link para o video de demonstração</a>

---

# aprendizados

Esse projeto ajudou no entendimento de:
- Utilização de tipos de navegadores REACT
- Gerenciamento de interfaces visuais e efeitos
- Compreensão e manipulação de salvamento de dados em bancos n/relacionais (FIREBASE)
- Utilização de responsividade e interface para plataformas mobile e web
- Uso de Javascript e HTML integrado 
 
---

# futuro

      É esperado os aprendizados adquiridos e concebidos no projeto uma contribuição maior em projetos mais complexos,integrações em projetos empresariais, participações em sistemas já estruturados e capacidade de operar em manutenção, inovação e adequação nos ambitos de REACT e desenvolvimento de aplicativos móveis.
# atualizacoes

- Funções para atualizar nome, idade e contato do usuário
- Não é mais necessário relogar para atualizar saldo novo
- Opção de sair da aplicação sem alterar nenhum campo de dados de usuário
