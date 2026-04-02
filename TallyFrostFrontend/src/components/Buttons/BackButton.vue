<template>
    <PrimeButton
        size="large"
        label="Back"
        icon="pi pi-chevron-left"
        rounded
    ></PrimeButton>
</template>

<style lang="css" scoped>
.p-button {
    --p-button-primary-color: var(--primary-brand-text);
    --p-button-primary-background: none;
    --p-button-primary-border-color: none;

    --p-button-primary-hover-background: none;
    --p-button-primary-hover-border-color: none;

    --p-button-primary-active-background: none;
    --p-button-primary-active-border-color: none;
}

    .p-button:is(:hover) {
        color: var(--primary-text);
    }
</style>