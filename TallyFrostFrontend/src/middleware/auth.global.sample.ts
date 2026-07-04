import { useUserStore } from '~/stores/userStore';

export default defineNuxtRouteMiddleware (async (to, from) =>
{
    if (to.meta.public)
        return

    const userStore = useUserStore();

    if (!userStore.user)
    {
        try {
            await userStore.verify();
        } catch {
            return navigateTo('/login');
        }
    }
});