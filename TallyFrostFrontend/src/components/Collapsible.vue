<script setup lang="ts">
    const collapsed = ref(true);
    const chevronIcon = computed(() =>
        collapsed.value === true
            ? 'pi pi-chevron-right'
            : 'pi pi-chevron-down'
    );
    const toggleCollapse = () => (collapsed.value = !collapsed.value);
</script>

<template>
    <div style="margin-bottom: 2rem;">
        <div class="header">
            <PrimeButton 
                :icon="chevronIcon" 
                @click="toggleCollapse" 
                class="p-button-text self-center" 
                rounded
                size="medium"
            ></PrimeButton>
            <slot name="header"></slot>
        </div>
        <div v-if="!collapsed">
            <slot name="content"></slot>
        </div>
    </div>
</template>

<style scoped>
    .header {
        display: flex;
        flex-direction: row;
        background: inherit;
    }
</style>