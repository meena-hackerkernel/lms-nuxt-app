<template>
  <div class="flex min-h-screen bg-gray-100">



    <!-- Main Content -->
    <div class="flex-1 p-6 space-y-6">

      <HeaderBar />

      <!-- Top Blue Section -->
      <div class="bg-gradient-to-r from-blue-600 to-blue-500 
                  text-white p-6 rounded-2xl flex justify-between items-center">

        <div>
          <h2 class="text-2xl font-bold">
            My Children ({{ children.length }})
          </h2>
          <p class="text-sm opacity-80">
            Manage and monitor your children's academic progress
          </p>
        </div>

        <button class="bg-white text-blue-600 px-5 py-2 rounded-xl font-medium">
          + Register New Scholar
        </button>

      </div>

      <!-- Children Cards -->
      <div class="grid grid-cols-3 gap-6">
        <ChildCard
          v-for="child in children"
          :key="child.id"
          :child="child"
        />
      </div>

    </div>
  </div>
</template>

<script setup>
import Sidebar from '@/components/parent/Sidebar.vue'
import HeaderBar from '@/components/HeaderBar.vue'
import ChildCard from '@/components/ChildCard.vue'

definePageMeta({
  layout: 'parent'
})

const children = [
  {
    id: 1,
    name: 'Leo Martinez',
    grade: 7,
    age: 12,
    progress: 78,
    hours: 45,
    completed: 12
  },
  {
    id: 2,
    name: 'Mia Martinez',
    grade: 5,
    age: 10,
    progress: 85,
    hours: 38,
    completed: 15
  },
  {
    id: 3,
    name: 'Emma Martinez',
    grade: 3,
    age: 8,
    progress: 92,
    hours: 28,
    completed: 10
  }
]
</script>