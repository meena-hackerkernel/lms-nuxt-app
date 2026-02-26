<script setup>
import CourseFilters from '@/components/courses/CourseFilters.vue'
import CourseCard from '@/components/courses/CourseCard.vue'
const props = defineProps({
  role: {
    type: String,
    required: true
  }
})

const courses = [
  {
    id: 1,
    title: "Web Development for Kids",
    instructor: "Ms. Jennifer Lee",
    rating: 4.8,
    credits: 50,
    sessions: 14,
    enrolled: 167
  },
  {
    id: 2,
    title: "Python Basics",
    instructor: "Mr. John Smith",
    rating: 4.6,
    credits: 40,
    sessions: 10,
    enrolled: 120
  }
]
</script>

<template>
  <div class="space-y-6">

    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold">Browse Courses</h1>
      <p class="text-gray-500 text-sm">
        {{ courses.length }} Courses available
      </p>
    </div>

    <!-- Layout -->
    <div class="flex gap-6">

      <!-- Filters -->
      <CourseFilters />

      <!-- Courses Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
        <CourseCard
          v-for="course in courses"
          :key="course.id"
          :course="course"
          :role="role"
        />
      </div>

    </div>
  </div>
</template>