<script setup lang="ts">
  import Card from '@/components/Card.vue'
  import './Login'
  import TextInput from '@/components/TextInput.vue'
</script>

<template>
  <div class="h-full flex justify-center items-center gap-4">
    <Card :size="'lg'">
      <template #body> test </template>
    </Card>
  </div>
</template>

<style scoped>
  @import './Login.css';
</style>
