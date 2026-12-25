import { defineConfig } from 'steiger'
import fsd from '@feature-sliced/steiger-plugin'

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // task-list、task-new、task-detail の「task」の繰り返しは、今は直さないと決めた
    rules: { 'fsd/repetitive-naming': 'off' },
  },
])
