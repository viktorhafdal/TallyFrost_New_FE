<script setup lang="ts">
    definePageMeta(
        {
            public: true,
            middleware: ['guest-only'],
        }
    );
</script>

<template>
    <div>
        <SignUpForm />
    </div>
</template>