<script setup lang="ts">
    import type { Location, LocationDto } from '~/types/domain/location';
    import type { ModalMode } from '~/types/ui/modalMode';
    import { useLocationApiService } from '~/services/api/locationApiService';
    const locationApiService = useLocationApiService();

    const props = defineProps<{
        mode: ModalMode
        location: Location | null
        homeId: number
        visible: boolean
    }>()
    const emit = defineEmits(['close', 'update'])

    const headerText = computed(() => `${props.mode} location`)
    const submitBtnText = computed(() => {
        if (props.mode === 'Add') return 'Add location'
        else if (props.mode === 'Edit') return 'Update location'
    })

    const locationName = ref<string>(props.location?.name ?? '')

    const handleClose = () => {
        locationName.value = ''
        emit('close')
    }

    const handleLocationUpsert = async () => {
        if (locationName.value && props.homeId) {
            if (props.mode === 'Add') {
                const locationDto: LocationDto = {
                    name: locationName.value,
                    homeId: props.homeId,
                }
                await locationApiService.post(locationDto)
                emit('update')
            } else if (props.mode === 'Edit') {
                const location = {
                    id: props.location!.id,
                    name: locationName.value,
                    homeId: props.homeId,
                }
                await locationApiService.update(location.id, location)
                emit('update')
            }
            handleClose()
        } else {
            //TODO: add validation handling
        }
    }
</script>

<template>
    <PrimeDialog :visible="visible" modal :header="headerText" :closable="false" :style="{ width: '25rem' }">
        <div class="flex flex-col items-center gap-4 mb-4">
            <PrimeFloatLabel variant="in">
                <PrimeInputText id="locationName" v-model="locationName" class="flex-auto" autocomplete="off"></PrimeInputText>
                <label for="locationName">Location name</label>
            </PrimeFloatLabel>
        </div>
        <div class="flex justify-end gap-2 pt-4">
            <PrimeButton type="button" label="Cancel" severity="secondary" @click="handleClose"></PrimeButton>
            <PrimeButton type="button" :label="submitBtnText" @click="handleLocationUpsert"></PrimeButton>
        </div>
    </PrimeDialog>
</template>