<script setup lang="ts">
  import Card from '../Card.vue'
  import type { ColumnConfig, SortState } from '../../models/common.model'
  import Filter from './Filter.vue'
  import Pagination from './Pagination.vue'
  import Table from './Table.vue'

  interface Props {
    columnConfig: Record<string, ColumnConfig>
    columns: Record<string, any>[]
    totalCount: number
    tootltip?: string[]
  }

  const props = withDefaults(defineProps<Props>(), {})

  const emit = defineEmits<{
    (e: 'btn-filter'): void
    (e: 'sort', data: SortState): void
    (e: 'page-change', page: number): void
    (e: 'input-search', search: string): void
  }>()

  function btnFilter() {
    emit('btn-filter')
  }

  function sort(sort: SortState) {
    emit('sort', sort)
  }

  function pageChange(page: number) {
    emit('page-change', page)
  }

  function inputSearch(search: string) {
    emit('input-search', search)
  }
</script>

<template>
  <Card>
    <template #body>
      <Filter
        @btn-filter="btnFilter"
        :tooltip="props.tootltip"
        @input-search="inputSearch"
      />
      <Table
        :column-config="props.columnConfig"
        @sort="sort"
        :columns="props.columns"
      />
      <Pagination
        v-if="props.totalCount"
        :limit="10"
        :total-count="props.totalCount"
        @page-change="pageChange"
      />
    </template>
  </Card>
</template>
