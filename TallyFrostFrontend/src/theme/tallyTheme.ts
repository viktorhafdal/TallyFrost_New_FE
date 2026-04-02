import { definePreset } from "@primeuix/themes";
import Aura from '@primeuix/themes/aura'

export const TallyPreset = definePreset(Aura, {
    primitive: {
        brand: {
            50: '#f6f8fb',
            100: '#d2dfed',
            200: '#aec6df',
            300: '#8aadd1',
            400: '#6694c2',
            500: '#427bb4',
            600: '#386999',
            700: '#2e567e',
            800: '#244463',
            900: '#1a3148',
            950: '#111f2d'
        }
    },
    semantic: {
        primary: {
            50: '{brand.50}',
            100: '{brand.100}',
            200: '{brand.200}',
            300: '{brand.300}',
            400: '{brand.400}',
            500: '{brand.500}',
            600: '{brand.600}',
            700: '{brand.700}',
            800: '{brand.800}',
            900: '{brand.900}',
            950: '{brand.950}'
        },

        highlight: {
            background: '{brand.100}',
            focusBackground: '{brand.200}',
            color: '{brand.900}',
            focusColor: '{brand.900}'
        },

        focus: {
            ring: {
                color: '{brand.500}'
            }
        }
    }
});

export default TallyPreset;