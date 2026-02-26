<script setup>
import { computed } from 'vue'
import ScheduleCard from '@/components/parent/ScheduleCard.vue'

const props = defineProps({
  classes: {
    type: Array,
    required: true
  }
})

const grouped = computed(() => {
  const map = {}

  props.classes.forEach((item) => {
    if (!map[item.date]) {
      map[item.date] = []
    }
    map[item.date].push(item)
  })

  return map
})
</script>

<template>
  <div class="space-y-6">
    <div v-for="(items, date) in grouped" :key="date">
      <h2 class="font-semibold text-gray-700 mb-2">
        {{ date }}
      </h2>

      <div class="space-y-3">
        <ScheduleCard
          v-for="item in items"
          :key="item.id"
          :item="item"
          timeline
        />
      </div>
    </div>
  </div>
</template>