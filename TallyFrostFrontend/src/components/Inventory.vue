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
            toastService.error(
                'An error occured',
                'An error occured fetching Home or Location data. Please try again.'
            );
        }
    });
</script>

<template>
    <div class="container">
        <HomeModal 
            @close="showHomeModal = false" 
            @update="getHomes" 
            :visible="showHomeModal" 
            :mode="'Add'"
            :home="null" 
        />
        <HomeBanner 
            class="text-center" 
            :homes="homes" 
            @showHomeModal="showHomeModal = true"
        />
        <div v-if="homes.length > 0">
            <h1 class="text-4xl pb-3">Locations</h1>
            <div>
                <div v-for="location in locations" 
                    :key="location.id" 
                    class="w-full mx-auto"
                >
                    <LocationCollapsible 
                        @update="getLocations" 
                        :location="location" 
                        :allLocations="locations"
                        :currentHomeName="currentHome!.name"
                    />
                </div>
            </div>

            <div class="card flex justify-center text-center">
                <PrimeButton 
                    label="Add location" 
                    @click="showLocationModal = true">
                </PrimeButton>
                <LocationModal 
                    @close="showLocationModal = false" 
                    @update="getLocations" 
                    :visible="showLocationModal"
                    :mode="'Add'" 
                    :homeId="currentHome!.id" 
                    :homeName="currentHome!.name"
                    :location="null" 
                />
            </div>
        </div>
    </div>
</template>