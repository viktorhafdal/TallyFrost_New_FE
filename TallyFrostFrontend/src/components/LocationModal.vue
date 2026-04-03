<script setup lang="ts">
    import type { Location, LocationDto } from '~/types/domain/location';
    import type { ModalMode } from '~/types/ui/modalMode';
    import { useLocationApiService } from '~/services/api/locationApiService';
    const locationApiService = useLocationApiService();

    const props = defineProps<{
        mode: ModalMode
        location: Location | null
        homeId: number
        homeName?: string | undefined 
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
    <PrimeDialog 
        modal 
        :visible="visible" 
        :draggable="false"
        :header="headerText"
        :close-button-props="setModalCloseButtonProps(handleClose)"
        style="width: var(--modal-base-width);"
    >
        <span class="block mb-8" style="color: var(--text-muted);">Add a new location to <strong>{{ props.homeName }}</strong>.</span>
        <div class="flex flex-col gap-4 mb-4">
            <PrimeFloatLabel variant="in">
                <PrimeInputText 
                    id="locationName" 
                    v-model="locationName" 
                    class="w-full" 
                    autocomplete="off">
                </PrimeInputText>
                <label for="locationName">Location name</label>
            </PrimeFloatLabel>
        </div>
        <div class="flex gap-2 pt-4">
            <PrimeButton type="button" :label="submitBtnText" class="w-full" @click="handleLocationUpsert"></PrimeButton>
        </div>
    </PrimeDialog>
</template>