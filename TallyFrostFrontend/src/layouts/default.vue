<script setup lang="ts">
import { ToastPosition } from '~/types/ui/toast';

const route = useRoute()
const showHeader = computed(() => !['/login', '/signup'].includes(route.path))
</script>

<template>
    <PrimeToast :position="ToastPosition.TopRight" />
    <header v-if="showHeader">
        <NavBar />
    </header>
    <slot></slot>
</template>