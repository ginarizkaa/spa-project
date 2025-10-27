<script setup lang="ts">
  import { computed, ref } from 'vue'
  import Button from '../Button.vue'
  import TextInput from '../TextInput.vue'

  interface Props {
    limit?: number
    totalCount: number
  }

  const firstNumber = ref(1)
  const lastNumber = ref(10)
  const currentPage = ref(1)

  const page = computed({
    get: () => currentPage.value,
    set: (value: number) => {
      currentPage.value = value
    }
  })

  const currentFirstNumber = computed({
    get: () => firstNumber.value,
    set: (value: number) => {
      firstNumber.value = value
    }
  })

  const currentLastNumber = computed({
    get: () => lastNumber.value,
    set: (value: number) => {
      lastNumber.value = value
    }
  })

  const props = withDefaults(defineProps<Props>(), {
    totalCount: 0,
    limit: 10
  })

  const getTotalPage = computed(() => {
    return props.totalCount && props.limit ? Math.ceil(props.totalCount / props.limit) : 1
  })

  const emit = defineEmits<{
    (e: 'page-change', page: number): void
  }>()

  function btnAction(type: 'next' | 'prev' | 'first' | 'last' | 'input') {
    if (type === 'next' && page.value < getTotalPage.value) {
      page.value += 1
    } else if (type === 'prev' && page.value > 1) {
      page.value -= 1
    } else if (type === 'first') {
      page.value = 1
    } else if (type === 'last') {
      page.value = getTotalPage.value
    }
    firstNumber.value = (page.value - 1) * props.limit! + 1
    lastNumber.value = Math.min(page.value * props.limit!, props.totalCount)
    emit('page-change', page.value)
  }

  function inputPageChange(event: Event) {
    const target = event.target as HTMLInputElement
    const newInput = Number(target.value)
    if (isNaN(newInput) || newInput < 1 || newInput > getTotalPage.value) {
      target.value = page.value.toString() // Reset to current page value
      return
    }

    if (event.type === 'keydown') {
      page.value = Number(target.value)
      btnAction('input')
    } else if (event.type === 'blur') {
      target.value = page.value.toString() // Reset to current page value
    }
  }
</script>
<template>
  <div class="pt-4 flex justify-between items-center">
    <div>
      Showing <b>{{ currentFirstNumber }}</b> to <b>{{ currentLastNumber }}</b> of
      <b>{{ props.totalCount }}</b>
      results
    </div>
    <div class="flex items-center gap-2">
      <Button
        :is-disabled="page == 1"
        icon="caret-double-left"
        @click="btnAction('first')"
      />
      <Button
        :is-disabled="page == 1"
        icon="caret-left"
        @click="btnAction('prev')"
      />

      <input
        type="text"
        :value="page"
        @keydown.enter="inputPageChange"
        @blur="inputPageChange"
        class="border-b-1 border-gray-300 text-center input-page-fixed"
      />
      of <b>{{ getTotalPage }} </b>

      <Button
        :is-disabled="page == getTotalPage"
        icon="caret-right"
        @click="btnAction('next')"
      />
      <Button
        :is-disabled="page == getTotalPage"
        icon="caret-double-right"
        @click="btnAction('last')"
      />
    </div>
  </div>
</template>

<style>
  .input-page-fixed {
    width: 30px;
  }
</style>
