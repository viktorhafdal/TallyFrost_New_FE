<script setup lang="ts">
    import { useHomeApiService } from '~/services/api/homeApiService';
    import { useLocationApiService } from '~/services/api/locationApiService';
    import type { Home } from '~/types/domain/home';
    import type { Location } from '~/types/domain/location';

    const showLocationModal = ref(false);
    const showHomeModal = ref(false);

    const homeApiService = useHomeApiService();
    const locationApiService = useLocationApiService();

    const currentHome = ref<Home | null>(null);
    const homes = ref<Home[]>([]);
    const locations = ref<Location[]>([]);

    const getHomes = async () => {
        homes.value = await homeApiService.get();
        currentHome.value = homes.value[0] ?? null;
    }

    const getLocations = async () => {
        locations.value = await locationApiService.get();
    }

    onMounted(async () => {
        try {
            await getHomes();
            await getLocations();
        } catch (error) {
            // toastService.error(
                // 'An error occured',
                // 'An error occured fetching Home or Location data. Please try again.'
            // );
        }
    });
</script>

<template>
    <NuiContainer>
        <h1 class="text-4xl pb-3">Locations</h1>
        <NuiButton label="Hello world!" />
        <div v-for="location in locations" :key="location.id">
            <LocationCollapsible
                @update="getLocations"
                :location="location"
                :allLocations="locations"
                :currentHomeName="currentHome!.name"
            />
        </div>
    </NuiContainer>
</template>