import { NextRequest, NextResponse } from 'next/server'

// Mock de usuários (em produção, isso viria de um banco de dados)
const users = {
  admin: {
    username: 'admin',
    password: 'admin123',
    type: 'admin' as const,
  },
  client: {
    username: 'cliente',
    password: 'cliente123',
    type: 'client' as const,
  },
  // Login padrão com CPF
  default: {
    username: '12345678910',
    password: 'rayray',
    type: 'client' as const,
  },
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, password, userType } = body

    // Primeiro tenta o login padrão (CPF)
    if (username === users.default.username && password === users.default.password) {
      return NextResponse.json({
        success: true,
        user: {
          username: users.default.username,
          type: users.default.type,
        },
      })
    }

    // Depois tenta pelos tipos de usuário
    if (userType) {
      const user = users[userType as keyof typeof users]

      if (user && user.username === username && user.password === password) {
        return NextResponse.json({
          success: true,
          user: {
            username: user.username,
            type: user.type,
          },
        })
      }
    }

    return NextResponse.json(
      { error: 'Credenciais inválidas' },
      { status: 401 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao processar login' },
      { status: 500 }
    )
  }
}
