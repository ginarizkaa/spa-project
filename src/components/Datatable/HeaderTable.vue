<script setup lang="ts">
  import { ref, computed } from 'vue'
  import type { ColumnConfig, SortDirection, SortState } from '../../models/common.model'

  interface Props {
    columnConfig: Record<string, ColumnConfig>
  }

  const props = defineProps<Props>()

  const currentSort = ref<SortState>({})

  const emit = defineEmits<{
    (e: 'sort', data: SortState): void
  }>()

  const getSortDirection = computed(() => {
    return (columnName: string): SortDirection | undefined => {
      return currentSort.value.column === columnName ? currentSort.value.direction : undefined
    }
  })

  function handleSort(sortData: SortState) {
    const { column, direction } = sortData
    const currentDirection = currentSort.value.direction

    if (!currentDirection) {
      currentSort.value = { column: column, direction: 'desc' }
    } else if (currentDirection === 'desc' && (!direction || direction === 'asc')) {
      currentSort.value = { column: column, direction: 'asc' }
    } else {
      currentSort.value = {}
    }

    emit('sort', currentSort.value)
  }
</script>
<template>
  <thead class="border-b-2 border-gray-300">
    <tr>
      <th
        v-for="(config, key) in props.columnConfig"
        :key="key"
      >
        {{ config.name }}
        <template v-if="config.sortable">
          <i
            v-if="getSortDirection(config.name) === 'desc'"
            class="ph-bold ph-arrow-up cursor-pointer"
            @click="handleSort({ column: config.name, direction: 'asc' })"
          ></i>
          <i
            v-else-if="getSortDirection(config.name) === 'asc'"
            class="ph-bold ph-arrow-down cursor-pointer"
            @click="handleSort({ column: config.name, direction: 'desc' })"
          ></i>
          <i
            v-else
            class="ph-fill ph-arrows-down-up cursor-pointer"
            @click="handleSort({ column: config.name })"
          ></i>
        </template>
      </th>
    </tr>
  </thead>
</template>
