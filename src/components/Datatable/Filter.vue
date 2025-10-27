<script setup lang="ts">
  import { ref } from 'vue'
  import Button from '../Button.vue'
  import TextInput from '../TextInput.vue'

  const search = ref('')

  interface Props {
    tooltip?: string[]
  }

  const props = defineProps<Props>()

  const emit = defineEmits<{
    (e: 'input-search', value: string): void
    (e: 'btn-filter'): void
  }>()

  function onEnter() {
    emit('input-search', search.value)
  }

  function btnFilter() {
    emit('btn-filter')
  }
</script>

<template>
  <div class="flex justify-between items-center pb-4">
    <div class="w-1/3 flex items-center gap-1">
      <div class="w-full">
        <TextInput
          placeholder="search..."
          v-model="search"
          @keyup.enter="onEnter"
        />
      </div>
      <div
        v-if="props.tooltip"
        class="relative flex items-center group"
      >
        <i class="ph ph-info text-gray-500 text-xl cursor-pointer"></i>

        <div
          class="absolute left-full top-0 ml-3 group-hover:opacity-100 group-hover:visible opacity-0 invisible transition-all duration-200 ease-in-out bg-gray-800 text-white text-sm px-3 py-2 rounded-md shadow-lg whitespace-normal text-left z-50 w-50"
        >
          <span class="absolute -left-1 top-2 w-2 h-2 bg-gray-800 rotate-45"></span>
          can be filtered by:
          <ul
            role="list"
            class="list-disc pl-4 marker:text-white-400"
          >
            <li
              v-for="item in props.tooltip"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
    <Button
      icon="funnel"
      @click="btnFilter"
    />
  </div>
</template>
