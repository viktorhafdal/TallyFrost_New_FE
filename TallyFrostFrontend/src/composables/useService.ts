import { useApi } from '~/composables/useApi'

export const useService = <T>(endpoint: string) => {
    const api = useApi()

    const post = async (body: any): Promise<T> => {
        try {
            return await api.post<T>(endpoint, body)
        } catch (error) {
            console.error(`Error creating ${endpoint}: `, error)
            throw error
        }
    }

    const get = async (): Promise<T[]> => {
        try {
            return await api.get<T[]>(endpoint)
        } catch (error) {
            console.error(`Error fetching ${endpoint}: `, error)
            return []
        }
    }

    const getById = async (id: number): Promise<T> => {
        try {
            return await api.getById<T>(endpoint, id)
        } catch (error) {
            console.error(`Error fetching ${endpoint} (ID: ${id}): `, error)
            throw error
        }
    }

    const update = async (id: number, body: any): Promise<T> => {
        try {
            return await api.update<T>(endpoint, id, body)
        } catch (error) {
            console.error(`Error updating ${endpoint} (ID: ${id}): `, error)
            throw error
        }
    }

    const remove = async (id: number): Promise<boolean> => {
        try {
            await api.remove<T>(endpoint, id)
            return true
        } catch (error) {
            console.error(`Error deleting ${endpoint} (ID: ${id}): `, error)
            throw error
        }
    }

    return { post, get, getById, update, remove }
}