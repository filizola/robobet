
## 🚀 Instalação

### Pré-requisitos
- **Node.js** (versão 16 ou superior)
- **npm** ou **yarn**
- **Git**

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/robo_bet.git
cd robo_bet
```

### 2. Configure o Backend
```bash
cd backend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

### 3. Configure o Frontend
```bash
cd ../frontend

# Instale as dependências
npm install

# Configure as variáveis de ambiente (opcional)
cp .env.example .env
```

## ▶️ Como Executar

### Desenvolvimento

**1. Inicie o Backend:**
```bash
cd backend
npm run dev
```
🌐 Backend rodando em: `http://localhost:5000`

**2. Inicie o Frontend (em outro terminal):**
```bash
cd frontend
npm start
```
🌐 Frontend rodando em: `http://localhost:3000`

### Produção

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
# Sirva os arquivos da pasta build/
```

## 📡 API Endpoints

### Apostas (Bets)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/bets` | Lista todas as apostas |
| `GET` | `/api/bets/:id` | Busca uma aposta por ID |
| `POST` | `/api/bets` | Cria uma nova aposta |
| `PUT` | `/api/bets/:id` | Atualiza uma aposta |
| `DELETE` | `/api/bets/:id` | Deleta uma aposta |

### Exemplo de Payload

**Criar/Atualizar Aposta:**
```json
{
  "title": "Flamengo vs Palmeiras",
  "description": "Aposta no resultado do jogo",
  "amount": 100.00,
  "odds": 2.5,
  "status": "pending"
}
```

**Resposta:**
```json
{
  "id": "uuid-gerado",
  "title": "Flamengo vs Palmeiras",
  "description": "Aposta no resultado do jogo",
  "amount": 100.00,
  "odds": 2.5,
  "status": "pending",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## 🎯 Próximos Passos

- [ ] 🗄️ Integração com banco de dados (MongoDB/PostgreSQL)
- [ ] 🔐 Sistema de autenticação de usuários
- [ ] 📊 Dashboard com estatísticas
- [ ] 📱 Versão mobile (React Native)
- [ ] 🧪 Testes unitários e de integração
- [ ] 🚀 Deploy automatizado (CI/CD)
- [ ] 📈 Gráficos e relatórios
- [ ] 🔔 Sistema de notificações

## 🤝 Contribuição

Contribuições são sempre bem-vindas! Para contribuir:

1. **Fork** o projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. Abra um **Pull Request**

### Padrões de Commit
- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` documentação
- `style:` formatação
- `refactor:` refatoração
- `test:` testes

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ por **[Euclides Filizola]**

- 🌐 Website: [seu-website.com](https://seu-website.com)
- 📧 Email: seu-email@exemplo.com
- 💼 LinkedIn: [seu-linkedin](https://linkedin.com/in/seu-linkedin)
- 🐙 GitHub: [seu-github](https://github.com/seu-github)

---

⭐ **Se este projeto te ajudou, deixe uma estrela!** ⭐# 🎲 RoboBet - Sistema de Apostas CRUD

Um sistema completo de CRUD (Create, Read, Update, Delete) para gerenciamento de apostas esportivas, desenvolvido com React (frontend) e Node.js/Express (backend).

![React](https://img.shields.io/badge/React-18.x-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Express](https://img.shields.io/badge/Express-4.x-green)

## 📋 Índice

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Como Executar](#como-executar)
- [API Endpoints](#api-endpoints)
- [Contribuição](#contribuição)
- [Licença](#licença)

## ✨ Funcionalidades

- ✅ **Criar** novas apostas
- ✅ **Listar** todas as apostas
- ✅ **Editar** apostas existentes
- ✅ **Deletar** apostas
- ✅ **Interface responsiva** e moderna
- ✅ **API RESTful** completa
- ✅ **Validação de formulários**
- ✅ **Estados de loading**
- ✅ **Feedback visual** para ações

## 🛠 Tecnologias

### Frontend
- **React 18** com TypeScript
- **CSS3** modular e responsivo
- **Axios** para requisições HTTP
- **Create React App** como base

### Backend
- **Node.js** com Express
- **TypeScript** para tipagem
- **CORS** para comunicação frontend/backend
- **UUID** para geração de IDs únicos
- **Dotenv** para variáveis de ambiente

## 📁 Estrutura do Projeto