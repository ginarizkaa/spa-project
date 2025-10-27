<script setup lang="ts">
  import { computed } from 'vue'

  interface Props {
    label?: string
    icon?: string
    iconPosition?: 'append' | 'prepend'
    isDisabled?: boolean
    color?: 'primary' | 'secondary'
    isLoading?: boolean
  }

  const props = withDefaults(defineProps<Props>(), {
    iconPosition: 'append',
    isDisabled: false,
    isLoading: false
  })

  const isPrepend = computed(() => props.iconPosition === 'prepend')

  const emit = defineEmits(['click'])

  function onClick() {
    emit('click')
  }
</script>
<template>
  <button
    type="button"
    v-on:click="onClick"
    :disabled="isDisabled || isLoading"
    :class="[
      'font-medium text-white py-2 px-4 rounded-lg flex items-center gap-2',
      isDisabled || isLoading
        ? 'bg-gray-400 cursor-not-allowed'
        : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
    ]"
  >
    <template v-if="isLoading">
      <i class="ph-bold ph-circle-notch font-medium animate-spin"></i>
      <span class="italic">loading...</span>
    </template>
    <template v-else>
      <i
        v-if="icon && !isPrepend"
        :class="`ph-bold ph-${icon} font-medium`"
      ></i>
      {{ label }}
      <i
        v-if="icon && isPrepend"
        :class="`ph-bold ph-${icon} font-medium`"
      ></i>
    </template>
  </button>
</template>

<style>
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .animate-spin {
    animation: spin 1s linear infinite;
  }
</style>
