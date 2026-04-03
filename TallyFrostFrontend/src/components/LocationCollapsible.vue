<script setup lang="ts">
    import type { Location } from '~/types/domain/location';
    import type { Item } from '~/types/domain/item';
    import type { ModalMode } from '~/types/ui/modalMode';
    import { useItemApiService } from '~/services/api/itemApiService';
    import { useLocationApiService } from '~/services/api/locationApiService';

    const itemApiService = useItemApiService();
    const locationApiService = useLocationApiService();

    const props = defineProps<{
        location: Location
        allLocations: Location[] //TODO: LocationCollapsible should not know about allLocations
    }>()
    const emit = defineEmits(['update']);

    const showLocationModal = ref(false);
    const isRefreshing = ref(false);

    const items = ref<Item[]>([]);
    const showItemModal = ref(false);
    const itemModalMode = ref<ModalMode>('Add');
    const selectedItem = ref<Item | null>(null);

    const deleteConfirmationVisible = ref<boolean>(false);

    const getItemsForLocation = async() => {
        const allItems = await itemApiService.get();
        items.value = allItems.filter(
            (item) => item.locationId === props.location.id
        );
    };
    
    const deleteLocation = async () => {
        try {
            await locationApiService.remove(props.location.id);
            emit('update');
        } catch (error) {
            toastService.error('There was an error deleting the location!');
        }
    };

    const handleAddItem = () => {
        selectedItem.value = null;
        itemModalMode.value = 'Add';
        showItemModal.value = true;
    };

    const handleEditItem = (item: Item) => {
        selectedItem.value = item;
        itemModalMode.value = 'Edit';
        showItemModal.value = true;
    };

    const update = async () => {
        getItemsForLocation();
        emit('update');
    };

    const handleRefresh = async () => {
        isRefreshing.value = true;
        await update();
        isRefreshing.value = false;
    };

    const deleteItem = async (id: number) => {
        try {
            await itemApiService.remove(id);
            await getItemsForLocation();
            emit('update');
        } catch (error) {
            toastService.error('There was an error deleting the item!');
        }
    }

    onMounted(async () => {
        try {
            await getItemsForLocation();
        } catch (error) {
            toastService.error(
                `There was an error loading items for location ${props.location.name}`
            );
        }
    });
</script>

<template>
    <Collapsible>
        <template #header>
            <div class="flex flex-row flex-grow justify-between">
                <div class="flex justify-start">
                    <div>
                        <span class="text-xl ps-3">
                            {{ props.location.name }} &nbsp;
                        </span>
                        <EditButton @edit="showLocationModal = true" />
                    </div>
                </div>
                <div class="flex justify-end">
                    <AddButton
                        rounded
                        icon="pi pi-plus-circle"
                        @add="handleAddItem"
                        size="medium"
                        label="Add item"
                    />
                    <DeleteButton
                        label="Delete location"
                        size="medium"
                        @delete="deleteConfirmationVisible = true"
                    />
                    <RefreshButton
                        size="medium"
                        :class="{ 'pi-spin': isRefreshing }"
                        @refresh="handleRefresh"
                    />
                </div>
            </div>
        </template>

        <template #content>
            <PrimeDataTable
                :value="items"
                dataKey="id"
                :rowHover="true"
            >
                <template>
                    <PrimeColumn 
                        field="name"
                        header="Name"
                    ></PrimeColumn>
                    <PrimeColumn header="Expiration Date">
                        <template #body="{ data }">
                            {{ 
                                data.expiryDate
                                    ? FormatToEuString(data.expiryDate)
                                    : '-'
                            }}
                        </template>
                    </PrimeColumn>
                    <PrimeColumn header="Expires in (days)">
                        <template #body="{ data }">
                            {{
                                data.expiryDate
                                    ? `${CalculateDaysTillExpiryDate(data.expiryDate)} days`
                                    : '-'
                            }}
                        </template>
                    </PrimeColumn>
                    <PrimeColumn class="!text-end">
                        <template #body="{ data }">
                            <EditButton @edit="handleEditItem(data)" />
                            <DeleteButton @delete="() => deleteItem(data.id)" />
                        </template>
                    </PrimeColumn>
                </template>
            </PrimeDataTable>
        </template>
    </Collapsible>

    <PrimeDialog
        modal
        :visible="deleteConfirmationVisible"
        :draggable="false"
        :header="`Do you want to delete '${location.name}'?`"
        :close-button-props="setModalCloseButtonProps(() => deleteConfirmationVisible = false)"
        style="width: var(--modal-base-width)"
    >
        <span class="block mb-8" style="color: var(--text-muted);">
            {{ `Deleting '${location.name}' will also delete all the items in it!` }}
        </span>
        <div class="flex flex-row mt-11">
            <PrimeButton
                type="button"
                :label="`Yes, delete ${props.location.name}`"
                class="w-full delete-location-btn"
                @click="deleteLocation"
            />
        </div>
    </PrimeDialog>

    <div>
        <ItemModal
            @close="showItemModal = false"
            @add-item="update"
            @update-item="update"
            :mode="itemModalMode"
            :item="selectedItem"
            :visible="showItemModal"
            :locations="allLocations"
            :initial-location="location"
        />

        <LocationModal
            @close="showLocationModal = false"
            @update="emit('update')"
            :visible="showLocationModal"
            :mode="'Edit'"
            :homeId="location.homeId"
            :location="location"
        />
    </div>
</template>

<style lang="css" scoped>
    .delete-location-btn {
        --p-button-primary-color: var(--text-muted);
        --p-button-primary-background: var(--danger-colour);
        --p-button-primary-border-color: none;

        --p-button-primary-hover-color: var(--primary-text);
        --p-button-primary-hover-background: var(--danger-colour);
        --p-button-primary-hover-border-color: none;

        --p-button-primary-active-color: var(--primary-text);
        --p-button-primary-active-background: var(--danger-colour);
        --p-button-primary-active-border-color: none;
    }
</style>