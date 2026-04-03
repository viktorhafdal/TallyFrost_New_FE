<script setup lang="ts">
    import type { Home, HomeDto } from '~/types/domain/home';
    import type { ModalMode } from '~/types/ui/modalMode';
    import { useHomeApiService } from '~/services/api/homeApiService';

    const homeApiService = useHomeApiService();
    
    const props = defineProps<{
        mode: ModalMode,
        home: Home | null
        visible: boolean
    }>();

    const emit = defineEmits(['close', 'update']);

    const headerText = computed(() => `${props.mode} home`);
    const submitBtnText = computed(() => {
        if (props.mode === 'Add') return 'Add home'
        else if (props.mode === 'Edit') return 'Update home'
    });

    const homeName = ref<string>(props.home?.name ?? '');

    const handleClose = () => {
        emit('close');
    };

    const handleHomeUpsert = async () => {
        if (homeName.value) {
            if (props.mode === 'Add') {
                const homeDto: HomeDto = { name: homeName.value };
                await homeApiService.post(homeDto);
                emit('update');
            } else if (props.mode === 'Edit') {
                const home = {
                    id: props.home!.id,
                    name: homeName.value,
                };
                await homeApiService.update(home.id, home);
                emit('update');
            }
            handleClose();
        } else {
            //TODO: add validation handling
        }
    };
</script>

<template>
    <PrimeDialog
        modal
        :visible="visible"
        :draggable="false"
        :header="headerText"
        :close-button-props="setModalCloseButtonProps(handleClose)"
        style="width: var(--modal-base-width)"
    >
        <span class="block mb-8" style="color: var(--text-muted);">Add a new home to your profile.</span>
        <div class="flex flex-col">
            <PrimeFloatLabel variant="in">
                <PrimeInputText
                    id="homeName"
                    v-model="homeName" 
                    class="w-full"
                    autocomplete="off"
                ></PrimeInputText>
                <label for="homeName">Home name</label>
            </PrimeFloatLabel>
        </div>
        <div class="flex gap-2 pt-4">
            <PrimeButton
                type="button"
                :label="submitBtnText"
                class="w-full"
                @click="handleHomeUpsert"
            ></PrimeButton>
        </div>
    </PrimeDialog>
</template>