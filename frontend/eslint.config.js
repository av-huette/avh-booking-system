import pluginVue from 'eslint-plugin-vue';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
  { ignores: ['dist/**'] },
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    rules: {
      // A warning until the WebSocket messages are typed; then an error.
      '@typescript-eslint/no-explicit-any': 'warn',
      // Domain types are an interface and a class of the same name (see AGENTS.md, "Where code goes").
      '@typescript-eslint/no-unsafe-declaration-merging': 'off',
      // The global FontAwesome component is used as <icon> in every template.
      'vue/multi-word-component-names': ['error', { ignores: ['icon'] }],
    },
  },
  skipFormatting,
);
