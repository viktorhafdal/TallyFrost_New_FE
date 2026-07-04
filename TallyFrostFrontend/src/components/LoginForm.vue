<script setup lang="ts">
    import { useUserApiService } from '~/services/api/userApiService';
    import { ExternalAuthProvider } from '~/types/domain/externalAuthProvider';
    import type { authProviderButton } from '~/types/ui/authProviderButton';
    import { loginSchema } from '~/types/validation/userValidation';
    import * as z from 'zod';
    import type { LoginUserDto } from '~/types/domain/user';

    const userApiService = useUserApiService();
    const externalAuthProviders: authProviderButton[] =
        [
            { provider: ExternalAuthProvider.Google, icon: 'pi pi-google' },
        ];

    const validationErrors = ref<{ userEmail?: string, password?: string }>({});

    const userEmail = ref<string>('');
    const userPassword = ref<string>('');

    const validateField = (field: 'userEmail' | 'password') => {
        const fieldValue = field === 'userEmail'
            ? userEmail.value
            : userPassword.value;
        const result = loginSchema.shape[field].safeParse(fieldValue);

        if (!result.success) {
            const formatted = z.treeifyError(result.error);
            validationErrors.value[field] = formatted.errors[0];
            return false;
        } else {
            delete validationErrors.value[field];
            return true;
        }
    };

    const handleUserLogin = async () => {
        const result = loginSchema.safeParse(
            {
                userEmail: userEmail.value,
                password: userPassword.value
            }
        );

        if (!result.success) {
            const formatted = z.treeifyError(result.error);
            validationErrors.value =
            {
                userEmail: formatted.properties?.userEmail?.errors[0],
                password: formatted.properties?.password?.errors[0]
            };

            return;
        }

        validationErrors.value = {};

        const loginUserDto: LoginUserDto =
        {
            email: userEmail.value,
            password: userPassword.value
        };

        try {
            await userApiService.login(loginUserDto);
            // toastService.success('Login successful!');

            return navigateTo('/');
        } catch (error) {
            // toastService.error
            // (
            //     'Failed to login!',
            //     'Login failed. Please make sure email and password are correct.'
            // );
        }
    };
</script>

<template>
    <div class="flex flex-col justify-center items-center" style="padding-top: 15vh;">
        <PrimeCard 
            style="width: 30rem; 
            overflow: hidden;" 
            class="pt-3 pb-3"
        >
            <template #title>
                <div>
                    <h1 class="text-center text-3xl">Login to TallyFrost</h1>
                </div>
            </template>
            <template #content>
                <div class="pt-3">
                    <PrimeIconField>
                        <PrimeInputIcon>
                            <i class="pi pi-at"></i>
                        </PrimeInputIcon>
                        <PrimeInputText
                            id="userEmail"
                            v-model="userEmail"
                            type="text"
                            placeholder="Email"
                            autofocus
                            fluid
                            @blur="validateField('userEmail')";
                        />
                    </PrimeIconField>
                    <div v-if="validationErrors.userEmail" class="text-red-500 text-sm pt-1 pl-1">
                        {{  validationErrors.userEmail }}    
                    </div>
                </div>
                <div class="pt-3">
                    <PrimeIconField>
                        <PrimeInputIcon>
                            <i class="pi pi-key"></i>
                        </PrimeInputIcon>
                        <PrimePassword
                            id="userPassword"
                            v-model="userPassword"
                            type="password"
                            placeholder="Password"
                            :feedback="false"
                            toggleMask
                            fluid
                            @blur="validateField('password')";
                        />
                    </PrimeIconField>
                    <div 
                        v-if="validationErrors.password" 
                        class="text-red-500 text-sm pt-1 pl-1"
                    >
                        {{  validationErrors.password }}    
                    </div>
                </div>
            </template>
            <template #footer>
                <div class="flex gap-4 mt-1">
                    <PrimeButton
                        label="Login"
                        @click="handleUserLogin"
                        class="w-full"
                    ></PrimeButton>
                </div>
                <div class="flex flex-col justify-center items-center">
                    <div class="pt-3">
                        Not signed up yet?
                        <NuxtLink to="/signup">
                            <strong class="signup-link">
                                Click here to sign up!
                            </strong>
                        </NuxtLink>
                    </div>
                </div>
            </template>
        </PrimeCard>
    </div>
    <div class="flex flex-col justify-center items-center">
        <PrimeCard
            style="width: 30rem; 
            overflow: hidden;" 
            class="mt-2 pt-3 pb-3"
        >
            <template #content>
                <div class="flex flex-row justify-center items-center">
                    <ExternalAuthButton 
                        v-for="(provider, index) in externalAuthProviders"
                        :key="index"
                        :icon="provider.icon"
                        :provider="provider.provider"
                    />
                </div>
            </template>
        </PrimeCard>
    </div>
</template>

<style lang="css" scoped>
    .signup-link {
        background: linear-gradient(
            to right,
            var(--primary-brand-text) 50%,
            var(--primary-text) 30%
        );
        background-size: 250% 100%;
        background-position: 100% 0;
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        transition: background-position 0.5s ease;
    }
    
    .signup-link:is(:hover) {
        background-position: 0 0;
    }
</style>