<script setup>
defineProps({
  item: Object
})
</script>

<template>
  <div
    class="bg-gray-50 rounded-xl p-3 shadow-sm border-l-4"
    :class="item.color"
  >
    <h3 class="text-sm font-semibold text-gray-800">
      {{ item.title }}
    </h3>

    <p class="text-xs text-gray-500 mt-1">
      {{ item.start }} - {{ item.end }}
    </p>

    <div class="flex items-center gap-2 mt-2">
      <img
        src="https://i.pravatar.cc/30"
        class="w-6 h-6 rounded-full"
      />
      <span class="text-xs text-gray-600">
        {{ item.child }}
      </span>
    </div>
  </div>
</template>