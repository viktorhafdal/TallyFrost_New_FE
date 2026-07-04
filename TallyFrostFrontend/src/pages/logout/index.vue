<script setup lang="ts">
    const userStore = useUserStore();
    const router = useRouter();

    onMounted(async () =>
    {
        try {
            await userStore.logout();
        } catch (error) {
            // toastService.error
            // (
            //     'Failed to log out!',
            //     'There was an error logging you out. Please try again.'
            // )
        } finally {
            router.push('/login');
        }
    })
</script>
<template></template>