<script setup lang="ts">
  import { computed } from 'vue'

  const Enums = {
    LabelPosition: {
      side: 'flex items-center',
      stack: 'flex flex-col gap-1'
    }
  } as const

  interface Props {
    placeholder?: string
    type?: string
    modelValue?: string
    label?: string
    labelPosition?: keyof typeof Enums.LabelPosition
    icon?: string
    iconPosition?: 'append' | 'prepend'
    error?: string
  }

  const props = withDefaults(defineProps<Props>(), {
    placeholder: 'input text...',
    type: 'text',
    labelPosition: 'stack',
    iconPosition: 'append',
    error: ''
  })

  const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void
  }>()

  function handleInput(event: Event) {
    const target = event.target as HTMLInputElement
    emit('update:modelValue', target.value)
  }

  const isPrepend = computed(() => props.iconPosition === 'prepend')

  const inputClass = computed(() => [
    'fs-14 text-base w-full p-2 rounded-xl focus:outline-none font-medium focus:ring-1 placeholder-gray-400 text-gray-800',
    props.error
      ? 'border border-red-500 focus:ring-red-500 focus:border-red-500'
      : 'border border-gray-300 focus:ring-blue-500 focus:border-blue-500'
  ])
</script>

<template>
  <div class="p-2">
    <div :class="Enums.LabelPosition[props.labelPosition]">
      <label
        v-if="label"
        class="mb-2 font-medium"
        :class="{ 'w-1/3': props.labelPosition === 'side' }"
        >{{ label }}</label
      >
      <div v-if="icon">
        <div
          v-if="isPrepend"
          class="relative w-full"
        >
          <input
            :type="props.type"
            :class="[...inputClass, 'pl-10 pr-3']"
            :placeholder="props.placeholder"
            :value="props.modelValue"
            @input="handleInput"
          />
          <span
            class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none"
          >
            <i :class="`ph ph-${icon} `"></i>
          </span>
        </div>
        <div
          v-if="!isPrepend"
          class="relative w-full"
        >
          <input
            :type="props.type"
            :class="[...inputClass, 'pl-3 pr-10']"
            :placeholder="props.placeholder"
            :value="props.modelValue"
            @input="handleInput"
          />
          <span
            class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 pointer-events-none"
          >
            <i :class="`ph ph-${icon} `"></i>
          </span>
        </div>

        <span
          v-if="props.error"
          class="text-red-500 text-xs pt-1 block italic"
        >
          <i class="ph ph-info"></i>
          {{ props.error }}
        </span>
      </div>
      <div
        v-else
        class="w-full"
      >
        <input
          :type="props.type"
          :class="inputClass"
          :placeholder="props.placeholder"
          :value="props.modelValue"
          @input="handleInput"
        />

        <span
          v-if="props.error"
          class="text-red-500 text-xs pt-1 block italic"
        >
          <i class="ph ph-info"></i>
          {{ props.error }}
        </span>
      </div>
    </div>
  </div>
</template>

<style>
  /* Hide number input spinners */
  input[type='number']::-webkit-inner-spin-button,
  input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    appearance: none;
    margin: 0;
  }

  /* For Firefox */
  input[type='number'] {
    -moz-appearance: textfield;
    appearance: textfield;
  }
</style>
