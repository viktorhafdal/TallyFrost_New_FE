import { useService } from '~/composables/useService';
import type { Home } from '~/types/domain/home';

export const useHomeApiService = () => useService<Home>('home');