# 📱 Atividades de Desenvolvimento Mobile

Este repositório contém uma coleção de projetos e exercícios práticos em **React Native** desenvolvidos com o ecossistema **Expo**. As atividades abordam componentes nativos, layouts interativos, gerenciamento de estado e estilizações modernas.

---

## 🚀 Projetos Recentes

### 1. 📰 Pagnoticia (`/Pagnoticia`)
Uma tela de notícias completa e estilizada que demonstra o uso avançado de rolagens verticais.
- **Componentes Chave**: `ScrollView`, `SafeAreaView`, `Image`, `Share`, `StatusBar`.
- **Recursos**:
  - Tema escuro premium (*sleek dark theme*) com azul neon.
  - Texto longo estruturado com divisores e caixas de citação (*blockquote*).
  - Letra capitular (*drop cap*) na introdução da matéria.
  - Botão de **Curtir** interativo e botão nativo de **Compartilhamento** de conteúdo.

### 2. 🛍️ Catálogo de Produtos (`/catalogo`)
Um catálogo de eletrônicos e gadgets moderno e responsivo.
- **Componentes Chave**: `ScrollView` (vertical e horizontal), `TextInput`, `Dimensions`, `Alert`.
- **Recursos**:
  - Exibição de 15 produtos com fotos reais (Unsplash), descrição e preço formatado em BRL.
  - Barra de pesquisa integrada para busca textual ativa.
  - Filtros dinâmicos por categoria através de abas roláveis horizontais.
  - Grade responsiva de 2 colunas adaptada ao tamanho do dispositivo.
  - Carrinho de compras interativo com contador e limpeza de carrinho.

---

## 📁 Outras Atividades do Repositório

* **`curso`**: Estrutura base de aprendizado e conceitos iniciais.
* **`feeddecarro`**: Feed interativo focado na exibição de cartões de automóveis.
* **`lista`**: Aplicativo de listagem e controle de tarefas/itens.
* **`loja`**: Interface de vitrine comercial e listagens de vendas.
* **`perfilmobil`**: Tela de perfil do usuário contendo biografia e configurações.
* **`safe`**: Área reservada para testes de segurança e estruturas estáveis.

---

## 🛠️ Como Executar Qualquer Projeto

Certifique-se de ter o **Node.js** instalado na sua máquina.

1. Abra o terminal e navegue até a pasta do projeto desejado:
   ```bash
   cd NomeDoProjeto
   # Exemplo:
   cd catalogo
   ```

2. Instale as dependências (caso seja a primeira vez executando):
   ```bash
   npm install
   ```

3. Inicie o servidor do Expo:
   ```bash
   npm start
   # ou
   npx expo start
   ```

4. Para visualizar o aplicativo:
   - Escaneie o QR Code com o aplicativo **Expo Go** no seu smartphone (Android/iOS).
   - Pressione `a` para rodar no Emulador Android.
   - Pressione `i` para rodar no Simulador iOS (requer macOS).
   - Pressione `w` para abrir a versão Web no navegador.
