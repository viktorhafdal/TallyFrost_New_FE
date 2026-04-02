<script setup lang="ts">
    const emit = defineEmits(['refresh']);
</script>

<template>
    <PrimeButton
        rounded
        icon="pi pi-refresh"
        @click="emit('refresh')"
        v-tooltip.bottom="{
            value: 'Refresh',
            showDelay: 100,
            hideDelay: 100,
        }"
    ></PrimeButton>
</template>

<style lang="css" scoped>
    .p-button{
        --p-button-primary-color: var(--primary-brand-text);
        --p-button-primary-background: none;
        --p-button-primary-border-color: none;

        --p-button-primary-hover-background: none;
        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-hover-border-color: none;

        --p-button-primary-active-background: none;
        --p-button-primary-active-color: var(--primary-brand-text);
        --p-button-primary-active-border-color: none;
    }
</style>