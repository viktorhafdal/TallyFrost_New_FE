import { useUser } from '~/composables/useUser'
import type { User, LoginUserDto, SignUpUserDto } from '~/types/domain/user'

export const useUserStore = defineStore('user', () => {
    const user = ref<User | null>(null)
    const loading = ref(false) // optional

    const userService = useUser()

    const isAuthenticated = computed(() => !!user.value)

    async function verify() {
        loading.value = true
        try {
            const verifiedUser = await userService.verify()
            user.value = verifiedUser
            return verifiedUser
        } finally {
            loading.value = false
        }
    }

    async function login(body: LoginUserDto) {
        loading.value = true
        try {
            await userService.login(body)
            return await verify()
        } finally {
            loading.value = false
        }
    }

    async function signup(body: SignUpUserDto) {
        loading.value = true
        try {
            return await userService.signup(body)
        } finally {
            loading.value = false
        }
    }

    async function logout() {
        loading.value = true
        try {
            await userService.logout()
            user.value = null
        } finally {
            loading.value = false
        }
    }

    function externalLogin(provider: string) {
        return userService.externalLogin(provider)
    }

    return {
        user,
        loading,
        isAuthenticated,
        verify,
        login,
        signup,
        logout,
        externalLogin,
    }
})