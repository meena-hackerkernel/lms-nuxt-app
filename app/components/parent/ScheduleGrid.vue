<script setup>
import ScheduleCard from '@/components/parent/ScheduleCard.vue'

defineProps({
  classes: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
    <div
      v-for="item in classes"
      :key="item.id"
      class="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
    >
      <ScheduleCard :item="item" />
    </div>
  </div>
</template>