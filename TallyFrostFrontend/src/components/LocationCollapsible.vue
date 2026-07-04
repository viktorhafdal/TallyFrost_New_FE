<script setup lang="ts">
    import type { Location } from '~/types/domain/location';
    import type { Item } from '~/types/domain/item';
    import type { ModalMode } from '~/types/ui/modalMode';
    import { useItemApiService } from '~/services/api/itemApiService';
    import { useLocationApiService } from '~/services/api/locationApiService';
    import type { TableColumn } from '@nuxt/ui';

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
            // toastService.error('There was an error deleting the location!');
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
            // toastService.error('There was an error deleting the item!');
        }
    }

    onMounted(async () => {
        try {
            await getItemsForLocation();
        } catch (error) {
            // toastService.error(
            //     `There was an error loading items for location ${props.location.name}`
            // );
        }
    });

    const columns: TableColumn<Item>[] = [
        {
            accessorKey: 'name',
            header: 'Name',
            cell: ({ row }) => `${row.getValue('name')}`
        },
        {
            header: 'Expiration date',
            cell: ({ row }) => {
                const data = new Date(row.getValue('expiryDate'));
                return data ? FormatToEuString(data) : '-';
            },
        },
        {
            header: 'Expires in (days)',
            cell: ({ row }) => {
                const data = new Date(row.getValue('expiryDate'));
                return data ? `${CalculateDaysTillExpiryDate(data)} days` : '-';
            }
        },
    ];
</script>

<template>
    <NuiCollapsible class="flex flex-col gap-2 w-48">
        <NuiButton
            class="group"
            :label="$props.location.name"
            color="neutral"
            variant="subtle"
            trailingIcon="i-lucide-chevron-down"
            block
            :ui="{trailingIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200'}"
        />

        <template #content>
            <NuiTable :data="items" :columns="columns" class="flex-1" />
        </template>
    </NuiCollapsible>
</template>