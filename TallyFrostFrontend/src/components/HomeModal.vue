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
        :header="headerText"
        :closable="false"
        :style="{ width: '25rem' }"
    >
        <div class="flex flex-col items-center gap-4 mb-4">
            <PrimeFloatLabel variant="in">
                <PrimeInputText
                    id="homeName"
                    v-model="homeName" 
                    class="flex-auto"
                    autocomplete="off"
                ></PrimeInputText>
                <label for="homeName">Home name</label>
            </PrimeFloatLabel>
        </div>
        <div class="flex justify-end gap-2 pt-4">
            <PrimeButton
                type="button"
                label="Cancel"
                severity="secondary"
                @click="handleClose"
            ></PrimeButton>
            <PrimeButton
                type="button"
                :label="submitBtnText"
                @click="handleHomeUpsert"
            ></PrimeButton>
        </div>
    </PrimeDialog>
</template>