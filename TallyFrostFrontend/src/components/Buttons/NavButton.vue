<script setup lang="ts">
    import type { NavButtonType } from '~/types/ui/navButton';

    const props = defineProps<NavButtonType>();
</script>

<template>
    <NuxtLink :to="props.route">
        <PrimeButton
            v-tooltip.bottom="{
                value: props.tooltip,
                showDelay: 100,
                hideDelay: 100,
            }"
            :icon="props.icon"
            size="large"
        />
    </NuxtLink>
</template>

<style lang="css" scoped>
    .p-button {
        margin-left: auto;

        --p-button-primary-color: var(--primary-brand-text);
        --p-button-primary-background: none;
        --p-button-primary-border-color: none;

        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-hover-background: none;
        --p-button-primary-hover-border-color: none;
    }
</style>