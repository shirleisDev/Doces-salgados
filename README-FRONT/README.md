🎂 Harmonia Gourmet - Mobile UI
Interface Premium desenvolvida em React Native (Expo) com foco em experiência de usuário (UX) para o setor de eventos e confeitaria de luxo. 🚀
🛠️ Tech Stack
Framework: Expo SDK 50+
Linguagem: TypeScript (TSX)
Styling: StyleSheet (CSS-in-JS)
Assets: Asset Management centralizado (Images/Fonts)
💎 Features Técnicas
📏 Viewport Proportion (30/70): Layout estruturado com Header estático (30vh) e Body dinâmico (70vh).
📦 Dynamic Grid System: Sistema de grade flexível com 3 colunas utilizando flexDirection: 'row' e flexWrap.
🎨 Linear Gradient UI: Implementação de gradientes vetoriais para profundidade visual nas tags de produtos.
🔡 Typography Custom: Integração de fontes via @expo-google-fonts para garantir identidade visual única.
📱 Responsive ScrollView: Container de rolagem otimizado com contentContainerStyle para listas extensas.
🔗 Deep Linking: Integração direta com API do WhatsApp para conversão imediata (CTA).


📁 Estrutura de Pastas
bash
├── app/
│   └── (tabs)/index.tsx    # Componente Principal (Screen)
├── assets/
│   └── images/
│       ├── img.js          # Asset Manager (Centralização de Imagens)
│       └── *.jpg           # Arquivos de imagem otimizados
└── data/
    └── produtos.js         # Estrutura de Dados Mockados

    Autor:shirlei 
    objetivo: Este é um Laboratório de Desenvolvimento (MVP) criado para fins de estudo e aperfeiçoamento técnico. O foco principal foi resolver desafios reais de interface e performance:
🧠 Arquitetura de Pastas: Organização de ativos para facilitar a manutenção.
📐 Desafio de Layout: Implementação de proporções matemáticas (30/70) via código.
⚡ Performance: Renderização otimizada de listas com ScrollView.
🎨 UI/UX Research: Estudo de caso baseado na identidade visual de marcas de luxo (ex: Lucinda Gaio).