<script setup lang="ts">
    const emit = defineEmits(['edit']);
</script>

<template>
    <PrimeButton
        rounded
        icon="pi pi-pen-to-square"
        @click="emit('edit')"
    ></PrimeButton>
</template>

<style lang="css" scoped>
    .p-button {
        margin-left: auto;

        --p-button-primary-color: var(--primary-brand-text);
        --p-button-primary-background: none;
        --p-button-primary-border-color: none;

        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-hover-background: var(--primary-brand-text);
        --p-button-primary-hover-border-color: none;
    }
</style>