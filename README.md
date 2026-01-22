# 🏐 Lista de Vôlei

Um aplicativo simples e eficiente para gerenciar listas de jogadores de vôlei, com lista principal e lista de espera.

## 🚀 Funcionalidades

- **Lista Principal**: Para jogadores confirmados com data do evento
- **Lista de Espera**: Para jogadores interessados mas não confirmados
- **Armazenamento Local**: Todos os dados são salvos no próprio dispositivo
- **Interface Mobile**: Design otimizado para celulares
- **Totalmente Offline**: Funciona sem internet após o primeiro acesso

## 📱 Como Usar

### Opção 1: Arquivo HTML Direto
1. Abra o arquivo `VolleyballListApp.html` diretamente no navegador
2. Salve como favorito para acesso rápido

### Opção 2: Servidor Local
1. Execute o servidor: `node server.js`
2. Acesse `http://localhost:3000` no navegador
3. Para usar no celular:
   - Conecte o celular à mesma rede Wi-Fi
   - Acesse o endereço IP do computador na porta 3000

## 🎯 Recursos

### Adicionar Jogadores
- Nome completo do jogador
- Escolha entre lista principal ou lista de espera
- Para lista principal: informe a data do evento

### Gerenciar Listas
- **Mover jogadores**: Transferir entre listas com um clique
- **Remover jogadores**: Excluir quando necessário
- **Contadores**: Veja quantos jogadores estão em cada lista

### Design Responsivo
- Interface adaptada para telas de celular
- Toques e gestos otimizados para mobile
- Cores e ícones intuitivos

## 💾 Armazenamento

Todos os dados são armazenados localmente no navegador usando `localStorage`, então:
- Os dados persistem mesmo após fechar o navegador
- Não é necessário conta ou login
- Funciona completamente offline
- Cada dispositivo tem sua própria lista

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3 (com Media Queries para responsividade)
- JavaScript (ES6+)
- localStorage API

## 🔧 Personalização

Você pode facilmente personalizar:
- Cores: Altere as variáveis CSS no início do arquivo
- Textos: Modifique as strings no código JavaScript
- Ícones: Substitua os emojis por imagens ou ícones SVG

## 📝 Estrutura do Código

```
VolleyballListApp.html
├── HTML Structure
├── CSS Styles (responsivo)
└── JavaScript Logic
    ├── Data Management
    ├── DOM Manipulation
    └── Event Handlers
```

## 🔒 Privacidade

- Todos os dados ficam no seu dispositivo
- Nenhuma informação é enviada para servidores externos
- Não há coleta de dados pessoais

## 🆘 Suporte

Se encontrar problemas:
1. Verifique se o JavaScript está habilitado no navegador
2. Limpe o cache do navegador
3. Tente em um navegador diferente

## 📄 Licença

Este projeto é gratuito para uso pessoal e educacional.

---

**Desenvolvido para facilitar a organização de jogos de vôlei entre amigos!** 🏐✨