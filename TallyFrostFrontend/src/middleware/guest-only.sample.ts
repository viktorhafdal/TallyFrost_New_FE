import { useUserStore } from "~/stores/userStore";

export default defineNuxtRouteMiddleware(async () =>
{
    const userStore = useUserStore();

    if (!userStore.user)
    {
        try {
            await userStore.verify();
            return navigateTo('/');
        } catch {
            return;
        }
    } else {
        return navigateTo('/');
    }
});