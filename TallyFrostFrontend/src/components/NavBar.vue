<script setup lang="ts">
    import type { NavButtonType } from '~/types/ui/navButton';

    const navButtons: NavButtonType[] =
    [
        { route: 'homes', icon: 'pi pi-home', tooltip: 'Homes' },
        { route: 'account', icon: 'pi pi-user', tooltip: 'Account' },
        { route: 'settings', icon: 'pi pi-cog', tooltip: 'Settings' },
        { route: 'logout', icon: 'pi pi-sign-out', tooltip: 'Sign out' }
    ]; 

    const checked = ref(false);
    const switchTheme = () =>
        document.body.classList.toggle("light"); 
</script>

<template>
    <div>
        <nav>
            <div class="flex justify-between items-center px-4 py-2">
                <div>
                    <NuxtLink to="/">
                        <NavLogoButton label="TallyFrost Logo" />
                    </NuxtLink>
                </div>
                <div>
                    <ul class="flex items-center gap-2">
                        <li class="flex items-center pe-2">
                            <PrimeToggleSwitch 
                                v-model="checked"
                                @update:model-value="switchTheme"
                            />
                        </li>
                        <li v-for="(navButton, index) in navButtons"
                            :key="index"
                        >
                            <NavButton v-bind="navButton" />
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </div>
</template>

<style lang="css" scoped>
.navbar {
    background-color: var(--tertiary-bg);
}
</style>