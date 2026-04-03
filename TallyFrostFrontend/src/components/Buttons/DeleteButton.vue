<script setup lang="ts">
    const emit = defineEmits(['delete']);
</script>

<template>
    <PrimeButton
        rounded
        icon="pi pi-times"
        @click="emit('delete')"
    ></PrimeButton>
</template>

<style lang="css" scoped>
    .p-button {
        margin-left: auto;

        --p-button-primary-color: var(--danger-colour);
        --p-button-primary-background: none;
        --p-button-primary-border-color: none;

        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-hover-background: var(--danger-colour);
        --p-button-primary-hover-border-color: none;

        --p-button-primary-active-color: var(--primary-text);
        --p-button-primary-active-background: var(--danger-colour);
        --p-button-primary-active-border-color: none;
    }
</style>