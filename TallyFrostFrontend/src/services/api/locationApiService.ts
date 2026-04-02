import { useService } from '~/composables/useService';
import type { Location } from '~/types/domain/location';

export const useLocationApiService = () => useService<Location>('location');