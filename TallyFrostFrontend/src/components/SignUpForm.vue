<script setup lang="ts">
    import { useUserApiService } from '~/services/api/userApiService';
    import { signupSchema } from '~/types/validation/userValidation';
    import * as z from 'zod';
import type { SignUpUserDto } from '~/types/domain/user';

    const userApiService = useUserApiService();

    const validationErrors = ref<{
        username?: string
        userEmail?: string
        password?: string
    }>({});

    const username = ref<string>('');
    const userEmail = ref<string>('');
    const userPassword = ref<string>('');

    const validateField = (field: 'username' | 'userEmail' | 'password') =>
    {
        let value: string;
        if (field === 'username') {
            value = username.value
        } else if (field === 'userEmail') {
            value = userEmail.value
        } else {
            value = userPassword.value
        }

        const result = signupSchema
                .shape[field]
                .safeParse(value);
            
        if (!result.success) {
            const formatted = z.treeifyError(result.error)
            validationErrors.value[field] = formatted.errors[0];
            
            return false;
        } else {
            delete validationErrors.value[field];

            return true;
        }
    }

    const handleUserSignup = async () =>
    {
        const result = signupSchema
            .safeParse(
                {
                    username: username.value,
                    userEmail: userEmail.value,
                    password: userPassword.value
                }
            );

        if (!result.success)
        {
            const formatted = z.treeifyError(result.error);
            validationErrors.value =
            {
                username: formatted.properties?.username?.errors[0],
                userEmail: formatted.properties?.userEmail?.errors[0],
                password: formatted.properties?.password?.errors[0],
            };
        }

        validationErrors.value = {};

        const signUpUserDto: SignUpUserDto =
        {
            username: username.value,
            emailAddress: userEmail.value,
            hashedPassword: userPassword.value
        };

        try {
            await userApiService.signup(signUpUserDto);
            // toastService.success
            // (
            //     'Sign up succesful!',
            //     'You can now login.'
            // ); 
            
            return navigateTo('/login');
        } catch (error) {
            // toastService.error(
            //     'Sign up failed!',
            //     'There was an error signing you up. Please try again.'
            // );
        }
    }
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
                    <BackButton
                        label="Back to login"
                        @click="navigateTo('/login')"
                    />
                </div>
                <div>
                    <h1 class="text-center text-4xl pt-3">Sign up to TallyFrost</h1>
                </div>
            </template>
            <template #subtitle>
                <div>
                    <h3 class="text-center">
                        Sign up here to continue to TallyFrost
                    </h3>
                </div>
            </template>
            <template #content>
                <div class="pt-3">
                    <PrimeIconField>
                        <PrimeInputIcon>
                            <i class="pi pi-user"></i>
                        </PrimeInputIcon>
                        <PrimeInputText
                            id="username"
                            v-model="username"
                            type="text"
                            placeholder="Username"
                            autofocus
                            fluid
                            @blur="validateField('username')";
                        />
                    </PrimeIconField>
                    <div v-if="validationErrors.userEmail" class="text-red-500 text-sm pt-1 pl-1">
                        {{  validationErrors.username }}    
                    </div>
                </div>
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
                        label="Sign up"
                        @click="handleUserSignup"
                        class="w-full"
                    ></PrimeButton>
                </div>
            </template>
        </PrimeCard>
    </div>
</template>