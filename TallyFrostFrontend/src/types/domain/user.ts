import { ExternalAuthProvider } from './externalAuthProvider';

type User = {
    id: number
    userName: string
    hashedPassword: string
    emailAddress: string
    authProvider: ExternalAuthProvider
    createdAt: Date
}

type LoginUserDto = {
    email: string
    password: string
}

type SignUpUserDto = {
    username: string
    emailAddress: string
    hashedPassword: string
    authProvider?: ExternalAuthProvider
}

export type { User, LoginUserDto, SignUpUserDto }