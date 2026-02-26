<script setup>
import ScheduleHeader from '@/components/parent/ScheduleHeader.vue'
import ScheduleGrid from '@/components/parent/ScheduleGrid.vue'
import ScheduleTimeline from '@/components/parent/ScheduleTimeline.vue'

definePageMeta({
  layout: 'parent'
})

const view = ref('grid')

const classes = ref([
  {
    id: 1,
    child: 'Leo Martinez',
    title: 'Introduction to Python',
    subject: 'Programming',
    date: '2026-02-09',
    start: '14:00',
    end: '15:00',
    color: 'bg-orange-500'
  },
  {
    id: 2,
    child: 'Mia Martinez',
    title: 'Creative Digital Art',
    subject: 'Arts',
    date: '2026-02-10',
    start: '16:00',
    end: '17:00',
    color: 'bg-green-500'
  }
])
</script>

<template>
  <div class="space-y-6">

    <ScheduleHeader
      :view="view"
      @update:view="view = $event"
    />

    <ScheduleGrid
      v-if="view === 'grid'"
      :classes="classes"
    />

    <ScheduleTimeline
      v-else
      :classes="classes"
    />

  </div>
</template>