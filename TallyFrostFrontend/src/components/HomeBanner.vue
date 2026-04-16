<script setup lang="ts">
    import type { Home } from '~/types/domain/home';
    defineProps<{ homes: Home[] }>();
    const emit = defineEmits(['showHomeModal']);
</script>

<template>
    <div class="w-full">
        <PrimeSelect
            v-if="homes.length > 0"
            id="selectedHome"
            v-model="homes[0]"
            :options="homes"
            option-label="name"
            size="large"
        ></PrimeSelect>
        <PrimeButton 
            icon="pi pi-plus-circle"
            size="large"
            :class="homes.length > 0 ? 'add-more-homes-btn' : 'add-home-btn'"
            :label="homes.length > 0 ? '' : 'Add home'"
            rounded
            @click="emit('showHomeModal')"
        />
        <span v-if="homes.length == 0" class="block mt-2" style="color: var(--text-muted);">Looks like you don't have any homes yet! Press the button to add your first home.</span>
    </div>
</template>

<style lang="css" scoped>
    .add-home-btn {
        width: 50%;

        --p-button-primary-color: var(--primary-text);
        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-active-color: var(--primary-text);
    }

    .add-more-homes-btn {
        --p-button-primary-color: var(--text-muted);
        --p-button-primary-background: none;
        --p-button-primary-border-color: none;

        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-hover-background: none;
        --p-button-primary-hover-border-color: none;

        --p-button-primary-active-color: var(--primary-text);
        --p-button-primary-active-background: none;
        --p-button-primary-active-border-color: none;
    }
</style>