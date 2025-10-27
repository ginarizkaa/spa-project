<script setup lang="ts">
  import { computed, ref } from 'vue'
  import type { ColumnConfig, SortDirection, SortState } from '../../models/common.model'

  interface Props {
    columnConfig: Record<string, ColumnConfig>
    columns: Array<Record<string, any>>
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
  <table class="table-component table-auto w-full">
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
    <tbody>
      <tr
        v-if="columns.length"
        v-for="(row, index) in props.columns"
        :key="index"
      >
        <td
          v-for="(config, key) in props.columnConfig"
          :key="key"
          :class="`text-${config.textAlign}`"
        >
          {{ row[key] }}
        </td>
      </tr>
      <tr v-else>
        <td
          colspan="100%"
          class="text-center py-4"
        >
          No data available
        </td>
      </tr>
    </tbody>
  </table>
</template>
<style>
  .table-component th {
    padding-bottom: 1rem;
  }

  .table-component td {
    padding: 0.5rem 0;
    border-bottom: 1px solid #e5e7eb;
  }
</style>
