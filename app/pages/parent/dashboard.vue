<template>
  <div class="flex min-h-screen bg-gray-100">



    <!-- Main Content -->
    <div class="flex-1 p-6 space-y-6">

      <HeaderBar />

      <!-- Blue Overview Card -->
      <StatsCard />

      <!-- Middle Section -->
      <div class="grid grid-cols-3 gap-6">
        <div class="col-span-2">
          <ProficiencyChart />
        </div>
        <LearningCredits />
      </div>

      <!-- Pending -->
      <PendingCard />

    </div>
  </div>
</template>

<script setup>
import Sidebar from '@/components/parent/Sidebar.vue'
import HeaderBar from '@/components/HeaderBar.vue'
import StatsCard from '@/components/StatsCard.vue'
import ProficiencyChart from '@/components/ProficiencyChart.vue'
import LearningCredits from '@/components/LearningCredits.vue'
import PendingCard from '@/components/PendingCard.vue'

definePageMeta({
  layout: 'parent'
})
</script>