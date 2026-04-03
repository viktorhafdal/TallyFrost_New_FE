<script setup lang="ts">
    import type { Item, ItemDto } from '~/types/domain/item';
    import type { Location } from '~/types/domain/location';
    import type { ModalMode } from '~/types/ui/modalMode';
    import { useItemApiService } from '~/services/api/itemApiService';

    type Props = {
        mode: ModalMode
        item: Item | null
        visible: boolean
        locations: Location[]
        initialLocation: Location
    };

    const props = defineProps<Props>();
    const emit = defineEmits(['close', 'addItem', 'updateItem']);
    
    const itemApiService = useItemApiService();

    const headerText = computed(() => `${props.mode} item`);
    const submitBtnText = computed(() => {
        if (props.mode === 'Add') return 'Add item'
        else if (props.mode === 'Edit') return 'Update item'
    });

    const selectedLocation = ref<Location>(props.initialLocation);
    const itemName = ref<string | null>(props.item?.name ?? null);

    //BUG: The datepicker shows date and not defaultDate
    // but if you don't pick a different date, it sends defaultDate
    const date = ref<Date | null>(new Date());
    const defaultDate = ref<Date | null>(new Date());
    defaultDate.value!.setDate(defaultDate.value!.getDate() + 5);
    const setDateToDefault = () => date.value!.setDate((defaultDate.value!.getDate()));
    setDateToDefault();

    watch(props, (newState, oldState) => {{
        if
        (
            newState.visible === true 
            && oldState.visible === false
        )
            setDateToDefault();

        itemName.value = newState.item?.name ?? null;
    }});

    const handleClose = () => {
        itemName.value = '';
        setDateToDefault();
        emit('close');
    }

    const handleItemUpsert = async () => {
    if 
    (
        itemName.value 
        && selectedLocation.value 
        && date.value
    )
    {
        if (props.mode === 'Add') {
            const itemDto: ItemDto = {
                Name: itemName.value,
                LocationId: selectedLocation.value.id,
                ExpiryDate: date.value,
            }
            await itemApiService.post(itemDto)
            emit('addItem')
        } else if (props.mode === 'Edit') {
            const item: Item = {
                id: props.item!.id,
                name: itemName.value,
                locationId: selectedLocation.value!.id,
                expiryDate: date.value,
            }
            await itemApiService.update(item.id, item)
            emit('updateItem')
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
        <span class="block mb-8" style="color: var(--text-muted);">Add a new item to <strong>{{ selectedLocation.name }}</strong>.</span>
        <div class="flex flex-col gap-4 mb-4">
            <PrimeFloatLabel variant="in">
                <PrimeInputText
                    id="itemName"
                    v-model="itemName"
                    class="w-full"
                    autocomplete="off"
                ></PrimeInputText>
                <label for="itemName">Item name</label>
            </PrimeFloatLabel>
            <PrimeFloatLabel variant="in">
                <PrimeSelect
                    id="selectedLocation"
                    v-model="selectedLocation"
                    :options="props.locations"
                    option-label="name"
                    class="w-full md:w-65"
                ></PrimeSelect>
                <label for="selectedLocation">Select a location</label>
            </PrimeFloatLabel>
            <PrimeFloatLabel variant="in">
                <PrimeDatePicker
                    id="expiryDate"
                    v-model="date"
                    class="w-full"
                    :default-value="defaultDate"
                ></PrimeDatePicker>
                <label for="expiryDate">Select expiration date</label>
            </PrimeFloatLabel>
        </div>
        <div class="flex gap-2 pt-4">
            <PrimeButton
                type="button"
                :label="submitBtnText"
                class="w-full"
                @click="handleItemUpsert"
            ></PrimeButton>
        </div>
    </PrimeDialog>
</template>