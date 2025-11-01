# Cine Penedo - Sistema de Cinema

Aplicação moderna de gerenciamento de cinema construída com **Next.js 15**, **React 19**, **TypeScript** e **Tailwind CSS**.

## 🚀 Tecnologias e Requisitos Técnicos

### Stack Principal
- **Framework**: Next.js 15.1 (App Router) com Server Components e Server Actions
- **React**: 19.0.x (compatível com Server Components, Suspense e novas APIs)
- **Linguagem**: TypeScript 5.8
- **Estilo**: Tailwind CSS 3.4
- **State Management**: 
  - Zustand 5.0 (autenticação e estado local)
  - TanStack Query 5.62 (fetching e cache de dados)

### Bibliotecas Adicionais
- **Carrossel**: Embla Carousel React 8.3
- **Utilitários**: clsx, tailwind-merge
- **Tooling**: ESLint, Prettier, Vitest, Playwright

### Funcionalidades Implementadas
✅ Tela inicial com botão "Login"  
✅ Tela de seleção de tipo de usuário (Administrador / Cliente)  
✅ Telas de login (Admin e Cliente)  
✅ Carrossel de filmes para clientes (com lazy loading)  
✅ Tela de datas e horários disponíveis ao clicar em filme  
✅ Mock API com Next.js API Routes  
✅ Autenticação com Zustand (persistente)  
✅ Proteção de rotas baseada em autenticação  

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn ou pnpm

## 🔧 Instalação

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute o servidor de desenvolvimento:**
```bash
npm run dev
```

3. **Acesse a aplicação:**
Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🔐 Credenciais de Teste

### Administrador
- **Usuário**: `admin`
- **Senha**: `admin123`

### Cliente
- **Usuário**: `cliente`
- **Senha**: `cliente123`

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes (Mock)
│   │   ├── auth/          # Autenticação
│   │   └── movies/        # Filmes e sessões
│   ├── movies/            # Página de filmes
│   ├── login/             # Página de login
│   ├── user-type/         # Seleção de tipo de usuário
│   └── admin/             # Painel administrativo
├── components/            # Componentes React reutilizáveis
├── store/                 # Zustand stores
├── types/                 # TypeScript types
└── img/                   # Imagens estáticas
```

## 🎨 Funcionalidades

### Fluxo do Usuário Cliente
1. **Tela Inicial** → Clicar em "Login"
2. **Seleção de Tipo** → Escolher "Cliente"
3. **Login** → Inserir credenciais (`cliente` / `cliente123`)
4. **Carrossel de Filmes** → Visualizar filmes disponíveis
5. **Datas e Horários** → Clicar em um filme para ver sessões disponíveis

### Fluxo do Administrador
1. **Tela Inicial** → Clicar em "Login"
2. **Seleção de Tipo** → Escolher "Administrador"
3. **Login** → Inserir credenciais (`admin` / `admin123`)
4. **Painel Admin** → Área administrativa (em desenvolvimento)

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run start` - Inicia servidor de produção
- `npm run lint` - Executa ESLint
- `npm run format` - Formata código com Prettier
- `npm test` - Executa testes unitários (Vitest)
- `npm run test:e2e` - Executa testes E2E (Playwright)

## 📱 Características

- ✅ **Responsivo**: Design adaptável para mobile e desktop
- ✅ **Acessível**: Implementação de ARIA labels e navegação por teclado
- ✅ **Performance**: Lazy loading de imagens, Server Components
- ✅ **SEO**: Metadata otimizada com Next.js
- ✅ **Type Safety**: TypeScript em todo o projeto
- ✅ **Modern UI**: Tailwind CSS com design moderno e gradientes

## 🔄 Próximos Passos

- [ ] Implementar seleção de assentos
- [ ] Sistema de reservas
- [ ] Painel administrativo completo
- [ ] Integração com banco de dados real
- [ ] Autenticação JWT mais robusta
- [ ] Testes unitários e E2E completos

## 📝 Notas

- As imagens dos filmes são placeholders do Unsplash
- Os dados de filmes e sessões estão em mock API routes
- A autenticação usa localStorage através do Zustand persist middleware

## 🐛 Problemas Conhecidos

Nenhum no momento. Se encontrar algum, por favor abra uma issue.

## 📄 Licença

Este projeto é privado e de uso interno.