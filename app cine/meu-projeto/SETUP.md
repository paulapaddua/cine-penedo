# 🚀 Guia de Setup - Cine Penedo

## Instruções de Instalação

### 1. Instalar Dependências

Execute o seguinte comando na raiz do projeto:

```bash
npm install
```

Isso instalará todas as dependências necessárias, incluindo:
- Next.js 15.1 com React 19
- Tailwind CSS
- TanStack Query
- Zustand
- Embla Carousel
- E todas as outras bibliotecas necessárias

### 2. Executar o Projeto

Após a instalação, execute:

```bash
npm run dev
```

O projeto estará disponível em: **http://localhost:3000**

## 📋 Credenciais para Teste

### Cliente
- **Usuário**: `cliente`
- **Senha**: `cliente123`

### Administrador
- **Usuário**: `admin`
- **Senha**: `admin123`

## 🎯 Fluxo de Teste

1. Acesse http://localhost:3000
2. Clique em "Login"
3. Selecione "Cliente"
4. Faça login com: `cliente` / `cliente123`
5. Visualize o carrossel de filmes
6. Clique em um filme para ver datas e horários disponíveis

## 📁 Estrutura de Arquivos Importantes

```
src/
├── app/                    # Rotas Next.js (App Router)
│   ├── page.tsx           # Tela inicial
│   ├── user-type/         # Seleção de tipo de usuário
│   ├── login/             # Página de login
│   ├── movies/            # Lista de filmes (clientes)
│   └── api/               # API Routes (mock)
├── components/            # Componentes React
├── store/                 # Zustand stores
└── types/                 # TypeScript types
```

## ⚠️ Notas Importantes

- O projeto foi migrado de **Vanilla TypeScript/Vite** para **Next.js com React 19**
- Os arquivos antigos na pasta `src/screens` e `src/utils` ainda existem, mas não são mais usados
- As imagens dos filmes são placeholders do Unsplash
- A autenticação persiste no localStorage automaticamente

## 🐛 Resolução de Problemas

### Erro ao instalar dependências
Certifique-se de ter Node.js 18+ instalado:
```bash
node --version
```

### Porta 3000 já está em uso
Use outra porta:
```bash
PORT=3001 npm run dev
```

### Erros de TypeScript
Execute:
```bash
npm run build
```
Para ver erros detalhados.

## ✨ Próximos Passos

Após verificar que tudo está funcionando, você pode:
- Personalizar os dados dos filmes em `src/app/api/movies/route.ts`
- Adicionar mais funcionalidades ao painel admin
- Implementar seleção de assentos
- Integrar com um banco de dados real
