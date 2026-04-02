<script setup lang="ts">
    const confirm = useConfirm();

    const emit = defineEmits(['deleteUser']);
    const props = defineProps<{
        username: string | undefined
    }>();

    const confirmDeletion = () =>
    {
        confirm.require(
            {
                message: `Are you sure you want to delete your account for ${props.username}?`,
                header: 'Delete user?',
                icon: 'pi pi-exlamation-triangle',
                rejectProps:
                {
                    label: 'Cancel',
                    severity: 'info',
                    outlined: true,
                },
                acceptProps:
                {
                    label: 'Delete user',
                    severity: 'danger',
                },
                accept: () =>
                {
                    emit('deleteUser');
                    confirm.close();
                },
                reject: () =>
                {
                    confirm.close();
                }
            }
        );
    };
</script>

<template>
    <PrimeConfirmDialog></PrimeConfirmDialog>
    <div class="card flex flex-wrap gap-2 justify-center">
        <PrimeButton
            variant="outlined"
            @click="confirmDeletion"
            :label="`Delete ` + props.username"
        ></PrimeButton>
    </div>
</template>

<style lang="css" scoped>
    .p-button {
        --p-button-outlined-primary-background: var(--danger-colour);
        --p-button-outlined-primary-border-color: var(--danger-colour);
        --p-button-outlined-primary-color: var(--danger-colour);

        --p-button-outlined-primary-hover-background: var(--danger-colour);
        --p-button-outlined-primary-hover-border-color: var(--danger-colour);
    }

    .p-button:is(:hover) {
        --p-button-outlined-primary-color: var(--p-text-color);
    }
</style>