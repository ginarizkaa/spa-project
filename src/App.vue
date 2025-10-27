<script setup lang="ts">
  import { RouterView } from 'vue-router'
  import Card from './components/Card.vue'
  import TextInput from '@/components/TextInput.vue'
  import Button from './components/Button.vue'
  import Calendar from './components/Calendar.vue'
  import Datatable from './components/Datatable/Datatable.vue'
  import type { ColumnConfig, SortState } from './models/common.model'

  function clickButton() {
    console.log('Button clicked from App.vue')
  }

  const columnConfig: Record<string, ColumnConfig> = {
    song: {
      name: 'Song',
      sortable: true
    },
    artist: {
      name: 'Artist',
      sortable: true,
      textAlign: 'left'
    },
    year: {
      name: 'Year',
      sortable: false,
      textAlign: 'center'
    }
  }

  const columns: Record<string, any>[] = [
    {
      song: 'The Sliding Mr. Bones (Next Stop, Pottersville)',
      artist: 'Malcolm Lockyer',
      year: 1961
    },
    { song: 'Witch Woman', artist: 'The Eagles', year: 1972 },
    { song: 'Shining Star', artist: 'Earth, Wind, and Fire', year: 1975 }
  ]

  const tooltip: string[] = ['name', 'email']

  function btnFilter() {
    console.log('Filter button clicked from App.vue')
  }

  function sort(sort: SortState) {
    console.log('Sorted Column from App.vue:', sort)
  }

  function pageChange(page: number) {
    console.log('Page changed to from App.vue:', page)
  }

  function inputSearch(search: string) {
    console.log('Search input from App.vue:', search)
  }
</script>

<template>
  <!-- <RouterView /> -->
  <br />
  <Datatable
    :column-config="columnConfig"
    :columns="columns"
    :total-count="25"
    :tootltip="tooltip"
    @btn-filter="btnFilter"
    @page-change="pageChange"
    @sort="sort"
    @input-search="inputSearch"
  />
  <br />
  <Card>
    <template #header>Whereas recognition of the inherent dignity</template>
    <template #body>body</template>
    <template #footer>footer</template>
  </Card>
  <TextInput icon="calendar-dots" />
  <TextInput
    icon="calendar-dots"
    icon-position="prepend"
  />
  <TextInput />
  <TextInput label="Label name" />
  <TextInput
    label="Label name"
    label-position="side"
  />
  <TextInput type="number" />
  <Calendar />
  <Calendar label-position="side" />
  <Button
    icon="download-simple"
    label="submit"
    :is-disabled="true"
    @click="clickButton"
  />
  <Button
    :is-loading="false"
    :is-disabled="false"
    icon="plus"
    label="submit"
    @click="clickButton"
  />
</template>
