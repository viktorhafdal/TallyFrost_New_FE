<script setup lang="ts">
import { useUserApiService } from '~/services/api/userApiService';

    const userStore = useUserStore();
    const userApiService = useUserApiService();
    const user = userStore.user;

    const handleDeleteUser = async () =>
    {
        try {
            await userApiService.deleteUser();
            location.reload();
        } catch (error) {
            toastService.error
            (
                'Error deleting user!',
                'There was an error deleting your user. Please try again.'
            );
        }
    }
</script>

<template>
    <div 
        class="container flex flex-col justify-center items-center" 
        style="padding-top: 15vh;"
    >
        <PrimeCard
            style="
                width: 40rem;
                overflow: hidden"
            class="pt-3 pb-3"
        >
            <template #header>
                <div class="flex flex-col justify-center items-center">
                    <PrimeAvatar
                        size="xlarge"
                        shape="circle"
                        :label="user?.userName?.charAt(0).toUpperCase()"
                    ></PrimeAvatar>
                    @{{ user?.userName }}
                </div>
            </template>
            <template #title>
                <div class="flex justify-center items-center">User information</div>
            </template>
            <template #content>
                <PrimeFluid class="flex flex-col justify-center items-center gap-y-3 mb-2">
                    <div>
                        <PrimeIftaLabel>
                            <PrimeInputText
                                id="username"
                                variant="filled"
                                :value="user?.userName"
                                readonly
                            ></PrimeInputText>
                            <label for="username">Username</label>
                        </PrimeIftaLabel>
                    </div>
                    <div>
                        <PrimeIftaLabel>
                            <PrimeInputText
                                id="emailAddress"
                                variant="filled"
                                :value="user?.emailAddress"
                                readonly
                            ></PrimeInputText>
                            <label for="emailAddress">Email</label>
                        </PrimeIftaLabel>
                    </div>
                    <div>
                        <PrimeIftaLabel>
                            <PrimeInputText
                                id="createdAt"
                                variant="filled"
                                :value="user ? FormatToEuString(user.createdAt) : ''"
                                readonly
                            ></PrimeInputText>
                            <label for="createdAt">Created</label>
                        </PrimeIftaLabel>
                    </div>
                </PrimeFluid>
            </template>
            <template #footer>
                <DeleteAccountButton
                    :username="user?.userName"
                    @deleteUser="handleDeleteUser"
                    class="w-full"
                    :label="`Delete ` + user?.userName"
                ></DeleteAccountButton>
            </template>
        </PrimeCard>
    </div>

    <div class="absolute bottom-5 right-5">
        <PrimeMessage
            closable
            severity="warn"
            class="bottom-4"
        >
            <p>This page is still under development.</p>
            <p>For now you can delete your account, if you wish to do so.</p>
        </PrimeMessage>
    </div>

    <PrimeConfirmDialog></PrimeConfirmDialog>
</template>

<style lang="css" scoped>
    .p-avatar {
        --p-avatar-background: var(--primary-brand-text);
    }
</style>