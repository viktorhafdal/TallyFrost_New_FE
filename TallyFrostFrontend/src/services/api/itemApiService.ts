import { useService } from '~/composables/useService';
import type { Item } from '~/types/domain/item';

export const useItemApiService = () => useService<Item>('item');