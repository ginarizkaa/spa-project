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
    modelValue?: string
    label?: string
    labelPosition?: keyof typeof Enums.LabelPosition
    error?: string
  }

  const props = withDefaults(defineProps<Props>(), {
    placeholder: 'input date...',
    labelPosition: 'stack',
    error: 'this field is required',
    label: 'label'
  })

  const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void
  }>()

  function handleInput(event: Event) {
    const target = event.target as HTMLInputElement
    emit('update:modelValue', target.value)
  }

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
      <div class="w-full relative">
        <div class="relative w-full">
          <input
            type="date"
            :class="[...inputClass, 'pl-3 pr-10']"
            :placeholder="props.placeholder"
            :value="props.modelValue"
            @input="handleInput"
          />
          <span
            class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 pointer-events-none"
          >
            <i :class="`ph ph-calendar-dots `"></i>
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
    </div>
  </div>
</template>

<style>
  /* Hide default calendar icon */
  input[type='date']::-webkit-calendar-picker-indicator {
    opacity: 0;
    width: 100%;
    height: 100%;
    position: absolute;
    right: 0;
    top: 0;
    cursor: pointer;
  }

  /* For Firefox */
  input[type='date'] {
    position: relative;
  }
</style>
