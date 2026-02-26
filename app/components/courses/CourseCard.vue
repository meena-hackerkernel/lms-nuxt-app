<script setup>
const props = defineProps({
  course: Object,
  role: String
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-sm p-4 space-y-3">

    <img
      src="https://via.placeholder.com/300x150"
      class="rounded-xl"
    />

    <div>
      <h3 class="font-semibold">
        {{ course.title }}
      </h3>
      <p class="text-sm text-gray-500">
        {{ course.instructor }}
      </p>
    </div>

    <div class="text-sm text-yellow-500">
      ⭐ {{ course.rating }}
    </div>

    <div class="text-sm text-gray-500">
      {{ course.sessions }} sessions • {{ course.enrolled }} enrolled
    </div>

    <!-- Role-Based Button -->
    <div class="pt-3">
      
      <!-- Parent View -->
      <button
        v-if="role === 'parent'"
        class="w-full bg-blue-600 text-white py-2 rounded-lg"
      >
        Request ({{ course.credits }} credits)
      </button>

      <!-- Tutor View -->
      <button
        v-else-if="role === 'tutor'"
        class="w-full bg-green-600 text-white py-2 rounded-lg"
      >
        Manage Course
      </button>

    </div>

  </div>
</template>