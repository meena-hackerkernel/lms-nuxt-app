<script setup>
const props = defineProps({
  view: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:view'])
</script>

<template>
  <div class="bg-gradient-to-r from-blue-600 to-blue-500 
              text-white p-6 rounded-2xl flex justify-between items-center">

    <div>
      <h2 class="text-2xl font-bold">Family Schedule</h2>
    </div>

    <div class="flex gap-2 bg-white/20 p-1 rounded-xl">

      <button
        @click="emit('update:view', 'grid')"
        :class="[
          'px-4 py-1 rounded-lg text-sm',
          view === 'grid'
            ? 'bg-white text-blue-600'
            : 'text-white'
        ]"
      >
        Grid
      </button>

      <button
        @click="emit('update:view', 'timeline')"
        :class="[
          'px-4 py-1 rounded-lg text-sm',
          view === 'timeline'
            ? 'bg-white text-blue-600'
            : 'text-white'
        ]"
      >
        Timeline
      </button>

    </div>
  </div>
</template>