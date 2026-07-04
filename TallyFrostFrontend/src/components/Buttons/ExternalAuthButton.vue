<script setup lang="ts">
    import { ExternalAuthProvider } from '~/types/domain/externalAuthProvider';

    const props = defineProps<{
        provider: ExternalAuthProvider
    }>();

    const userStore = useUserStore();

    const handleExternalLogin = async () =>
    {
        try {
            return await userStore.externalLogin
            (
                ExternalAuthProvider[props.provider]
            );
        } catch (error) {
            // toastService.error
            // (
            //     'Failed to login!',
            //     'Login failed. Please try again.'
            // );
        }
    }
</script>

<template>
    <PrimeButton
        :label="ExternalAuthProvider[props.provider]"
        rounded
        @click="handleExternalLogin"
    ></PrimeButton>
</template>

<style lang="css" scoped>
    .p-button {
        --p-button-primary-hover-color: var(--primary-bg);
        --p-button-primary-hover-background: var(--primary-text);
        --p-button-primary-hover-border-color: var(--primary-text); 
    }
</style>