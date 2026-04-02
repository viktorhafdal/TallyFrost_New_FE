import { getRequestHeader, type HTTPMethod } from 'h3'
import type { NitroFetchOptions, NitroFetchRequest } from 'nitropack'

type TallyFrostResponse<T> = {
    response: T
}

export const useApi = () => {
    const config = useRuntimeConfig()
    const baseURL = config.public.apiBaseUrl
    const returnUrl = config.public.frontendReturnUrl

    const request = async <T>(
        url: string,
        method: Lowercase<HTTPMethod>,
        body?: {},
        options?: NitroFetchOptions<NitroFetchRequest>
    ): Promise<T> => {
        const isSsr = import.meta.server
        const defaultHeaders: Record<string, string> = {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        }

        const fetchOptions: NitroFetchOptions<NitroFetchRequest> = {
            method: method,
            body,
            ...options,
            headers: {
                ...defaultHeaders,
                ...options?.headers,
            },
            credentials: isSsr ? 'omit' : 'include', //omit, since we use SSR-friendly creds below
        }

        if (isSsr) {
            const event = useRequestEvent()

            if (event) {
                const cookie = getRequestHeader(event, 'cookie')
                if (cookie)
                    (fetchOptions.headers as Record<string, string>).cookie =
                        cookie
            }
        }

        try {
            return (await $fetch<TallyFrostResponse<T>>(url, fetchOptions))
                .response
        } catch (error) {
            console.error(`Error executing ${method} API request: `, error)
            throw error
        }
    }

    const post = async <T>(
        endpoint: string,
        body: any,
        options?: NitroFetchOptions<NitroFetchRequest>
    ): Promise<T> => {
        return await request<T>(`${baseURL}/${endpoint}`, 'post', body, options)
    }

    const get = async <T>(endpoint: string): Promise<T> => {
        return await request<T>(`${baseURL}/${endpoint}`, 'get')
    }

    const getById = async <T>(
        endpoint: string,
        id: number,
        options?: NitroFetchOptions<NitroFetchRequest>
    ): Promise<T> => {
        return await request<T>(
            `${baseURL}/${endpoint}/${id}`,
            'get',
            (options = options)
        )
    }

    const update = async <T>(
        endpoint: string,
        id: number,
        body: any,
        options?: NitroFetchOptions<NitroFetchRequest>
    ): Promise<T> => {
        return await request<T>(
            `${baseURL}/${endpoint}/${id}`,
            'put',
            body,
            options
        )
    }

    const remove = async <T>(
        endpoint: string,
        id?: number,
        options?: NitroFetchOptions<NitroFetchRequest>
    ): Promise<T> => {
        return await request<T>(
            id ? `${baseURL}/${endpoint}/${id}` : `${baseURL}/${endpoint}`,
            'delete',
            (options = options)
        )
    }

    return { post, get, getById, update, remove, baseURL, returnUrl }
}