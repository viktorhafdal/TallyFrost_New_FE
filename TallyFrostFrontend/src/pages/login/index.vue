<script setup lang="ts">
    definePageMeta(
        {
            layout: 'login',
            public: true,
            middleware: ['guest-only']
        }
    );
</script>

<template>
    <div>
        <LoginForm />
    </div>
</template>