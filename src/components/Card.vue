<script setup lang="ts"></script>

<template>
  <div class="rounded-xl border border-gray-300 shadow-lg px-4 font-medium">
    <div
      v-if="$slots.header"
      class="py-4 border-gray-300 border-b-2 text-xl"
    >
      <slot name="header"></slot>
    </div>

    <div
      v-if="$slots.body"
      class="py-4"
    >
      <slot name="body"></slot>
    </div>

    <div
      v-if="$slots.footer"
      class="py-4 border-gray-300 border-t-2 text-xs"
    >
      <slot name="footer"></slot>
    </div>
  </div>
</template>
