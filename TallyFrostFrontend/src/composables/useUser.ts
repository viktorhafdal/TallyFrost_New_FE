import { useApi } from '~/composables/useApi'
import type { User, LoginUserDto, SignUpUserDto } from '~/types/domain/user'

export const useUser = () => {
    const api = useApi()

    const verify = async () => {
        try {
            return await api.get<User>('user/me')
        } catch (error) {
            console.warn('User not authenticated')
            throw error
        }
    }

    const signup = async (body: SignUpUserDto): Promise<SignUpUserDto> => {
        try {
            const endpoint = 'user'
            return await api.post<SignUpUserDto>(endpoint, body)
        } catch (error) {
            console.error('Error creating user: ', error)
            throw error
        }
    }

    const login = async (body: LoginUserDto): Promise<LoginUserDto> => {
        try {
            const endpoint = 'auth/login'
            return await api.post<LoginUserDto>(endpoint, body)
        } catch (error) {
            console.error(`Error logging in: `, error)
            throw error
        }
    }

    const externalLogin = async (provider: string) => {
        try {
            window.location.href = `${api.baseURL}/auth/externalLogin?provider=${provider}&returnUrl=${api.returnUrl}`
        } catch (error) {
            // toastService.error(
            //     `There was an error logging in with ${provider}. Please try again.`
            // )
            console.error(`Error logging in with external provider: `, error)
            throw error
        }
    }

    const logout = async (): Promise<void> => {
        try {
            const endpoint = 'auth/logout'
            return await api.get<void>(endpoint)
        } catch (error) {
            console.error('Error logging out: ', error)
            throw error
        }
    }

    const deleteUser = async (userId?: number): Promise<void> => {
        try {
            const endpoint = 'user'
            return await api.remove(endpoint, userId)
        } catch (error) {
            console.error('Error deleting user.')
            throw error
        }
    }

    return { verify, signup, login, externalLogin, logout, deleteUser }
}