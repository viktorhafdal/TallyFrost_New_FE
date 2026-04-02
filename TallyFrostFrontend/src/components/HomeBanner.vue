<script setup lang="ts">
    import type { Home } from '~/types/domain/home';
    defineProps<{ homes: Home[] }>();
</script>

<template>
    <div>
        <PrimeSelect
            id="selectedHome"
            v-model="homes[0]"
            :options="homes"
            :label-style="{ fontSize: '2rem', textAlign: 'center'}"
            :overlay-style="{ textAlign: 'center' }"
            option-label="name"
            class="w-max"
        ></PrimeSelect>
    </div>
</template>