<script setup lang="ts">
    const emit = defineEmits(['add']);
</script>

<template>
    <PrimeButton
        rounded 
        icon="pi pi-plus-circle" 
        @click="emit('add')"
    >
    </PrimeButton>
</template>

<style lang="css" scoped>
    .p-button {
        margin-left: auto;

        --p-button-primary-color: var(--primary-text);
        --p-button-primary-background: none;
        --p-button-primary-border-color: none;

        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-hover-background: var(--primary-brand-text);
        --p-button-primary-hover-border-color: none;
    }
</style>