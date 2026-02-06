# Impostor Game

Uma aplicação React interativa para jogar o jogo de impostor com amigos! Escolha entre diferentes modos de jogo, adicione jogadores e descubra quem é o impostor.

## 🎮 Características

- **Múltiplos Modos de Jogo:**
  - **Filmes e Séries**: Adivinhe o filme/série baseado em dicas (impostor vê apenas o gênero)
  - **Animais**: Identifique o animal (impostor vê apenas o continente)
  - **Palavras**: Descubra a palavra secreta (impostor sabe que é impostor)
  - **Profissões**: Adivinhe a profissão (impostor vê apenas o ambiente de trabalho)
  - **Perguntas**: Responda perguntas similares (impostor recebe pergunta similar)

- **Gerenciamento de Jogadores:**
  - Adicione jogadores com validação de nomes duplicados
  - Remova jogadores da lista
  - Seleção automática de quantidade de impostores baseada no número de jogadores

- **Lógica de Jogo:**
  - Atribuição aleatória de papéis (impostor ou jogador normal)
  - Revelação de informações específicas para cada papel
  - Temas únicos por rodada (sem repetição até recarregar a página)
  - Revelação final de todos os impostores

- **Design Responsivo:**
  - Interface otimizada para mobile
  - Layout fluido que funciona em qualquer dispositivo
  - Transições suaves e feedback visual

## 🚀 Como Usar

### Desenvolvimento Local

1. **Instale as dependências:**
```bash
pnpm install
```

2. **Inicie o servidor de desenvolvimento:**
```bash
pnpm run dev
```

3. **Abra seu navegador:**
```
http://localhost:3000
```

### Build para Produção

```bash
pnpm run build
```

### Preview da Build

```bash
pnpm run preview
```

## 📋 Fluxo da Aplicação

1. **Tela Inicial**: Adicione jogadores e selecione a quantidade de impostores
   - Mínimo 3 jogadores para começar
   - Com menos de 6 jogadores: máximo 1 impostor
   - Com 6 ou mais jogadores: máximo 3 impostores

2. **Seleção de Modo**: Escolha entre 5 modos de jogo diferentes
   - Cada modo tem descrição das informações que impostor e jogadores veem

3. **Gameplay**: Cada jogador revela sua informação
   - Impostor recebe informação limitada
   - Jogadores normais recebem informação completa
   - Próximo botão avança para o próximo jogador

4. **Finalização**: Revelação de todos os impostores
   - Veja quem era impostor
   - Opção de novo jogo com mesmos jogadores
   - Opção de voltar ao início

## 🛠️ Stack Tecnológico

- **React 19**: Framework UI
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Estilos responsivos
- **Wouter**: Roteamento cliente
- **React Icons**: Ícones
- **Poppins + Inter**: Tipografia

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona perfeitamente em:
- Dispositivos móveis (iPhone, Android)
- Tablets
- Desktops

## 🎨 Design

O design segue a filosofia **Moderno Minimalista** com:
- Paleta de cores: Azul vibrante (#3B82F6) com cinza claro
- Espaçamento generoso entre elementos
- Tipografia hierárquica clara
- Transições suaves em todas as ações
- Cartões com sombra sutil

## 🚀 Deploy na Vercel

### Opção 1: Conectar Repositório GitHub

1. Faça push do código para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Clique em "New Project"
4. Selecione seu repositório
5. Vercel detectará automaticamente que é um projeto Vite
6. Clique em "Deploy"

### Opção 2: Deploy via CLI

```bash
npm i -g vercel
vercel
```

### Variáveis de Ambiente (se necessário)

Não há variáveis de ambiente obrigatórias para esta aplicação. Ela funciona completamente no cliente.

## 📝 Estrutura de Arquivos

```
client/
├── src/
│   ├── pages/
│   │   ├── PlayersSetup.tsx      # Tela de adicionar jogadores
│   │   ├── GameModeSelection.tsx  # Seleção de modo
│   │   ├── Gameplay.tsx           # Tela principal do jogo
│   │   └── GameEnd.tsx            # Revelação de impostores
│   ├── contexts/
│   │   └── GameContext.tsx        # Estado global do jogo
│   ├── services/
│   │   └── moviesService.ts       # Integração com API de filmes
│   ├── data/
│   │   ├── animals.json           # Dados de animais
│   │   ├── words.json             # Dados de palavras
│   │   ├── professions.json       # Dados de profissões
│   │   └── questions.json         # Dados de perguntas
│   ├── App.tsx                    # Roteamento principal
│   └── index.css                  # Estilos globais
├── public/                        # Assets estáticos
└── index.html                     # HTML principal
```

## 🎯 Funcionalidades Implementadas

- ✅ Adicionar/remover jogadores com validação
- ✅ Seleção de quantidade de impostores
- ✅ 5 modos de jogo diferentes
- ✅ Atribuição aleatória de papéis
- ✅ Revelação de informações específicas por papel
- ✅ Temas únicos por rodada
- ✅ Revelação final de impostores
- ✅ Design responsivo e moderno
- ✅ Transições suaves
- ✅ Integração com API de filmes (com fallback)

## 🔧 Troubleshooting

### A aplicação não carrega
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Reinicie o servidor de desenvolvimento

### Filmes não carregam
- A aplicação usa dados de fallback se a API não responder
- Verifique sua conexão com a internet

### Estilos não aparecem
- Certifique-se de que o Tailwind CSS foi compilado
- Execute `pnpm run build` novamente

## 📄 Licença

MIT

## 👨‍💻 Autor

Criado com ❤️ para diversão com amigos!

---

**Divirta-se jogando! 🎭**
