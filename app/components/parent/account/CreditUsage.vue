<template>
  <div class="space-y-6">

    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h2 class="text-2xl font-semibold">
          Credit Usage <span class="text-blue-600">History</span>
        </h2>
        <p class="text-sm text-gray-500 mt-1">
          Track how your credits have been used below.
        </p>
      </div>

      <button
        class="flex items-center gap-2 border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 transition"
        @click="downloadPDF"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none"
          viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
        </svg>
        Download PDF
      </button>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-2xl border shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead class="bg-gray-50 text-gray-600">
            <tr>
              <th class="px-6 py-4 text-left font-medium">Date</th>
              <th class="px-6 py-4 text-left font-medium">Child</th>
              <th class="px-6 py-4 text-left font-medium">Course</th>
              <th class="px-6 py-4 text-left font-medium">Duration</th>
              <th class="px-6 py-4 text-left font-medium">Credits Used</th>
            </tr>
          </thead>

          <tbody class="divide-y">
            <tr
              v-for="item in paginatedData"
              :key="item.id"
              class="hover:bg-gray-50 transition"
            >
              <td class="px-6 py-4 text-gray-500">
                {{ item.date }}
              </td>

              <td class="px-6 py-4 font-medium text-gray-700">
                {{ item.child }}
              </td>

              <td class="px-6 py-4 text-gray-500">
                {{ item.course }}
              </td>

              <td class="px-6 py-4 text-gray-500">
                {{ item.duration }}
              </td>

              <td class="px-6 py-4 font-semibold text-blue-600">
                {{ item.credits }}
              </td>
            </tr>

            <tr v-if="!paginatedData.length">
              <td colspan="5" class="text-center py-8 text-gray-400">
                No credit usage found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div class="flex justify-center items-center gap-2 pt-4">
      <button
        class="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 disabled:opacity-40"
        :disabled="currentPage === 1"
        @click="currentPage--"
      >
        Back
      </button>

      <button
        v-for="page in totalPages"
        :key="page"
        @click="currentPage = page"
        class="w-9 h-9 text-sm rounded-lg border"
        :class="currentPage === page
          ? 'bg-blue-600 text-white border-blue-600'
          : 'hover:bg-gray-50'"
      >
        {{ page }}
      </button>

      <button
        class="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 disabled:opacity-40"
        :disabled="currentPage === totalPages"
        @click="currentPage++"
      >
        Next
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentPage = ref(2)
const perPage = 4

const creditUsage = ref([
  {
    id: 1,
    date: 'Feb 5, 2026',
    child: 'Leo Martinez',
    course: 'Introduction to Python',
    duration: '60 min',
    credits: 50
  },
  {
    id: 2,
    date: 'Feb 5, 2026',
    child: 'Mia Martinez',
    course: 'Creative Digital Art',
    duration: '60 min',
    credits: 45
  },
  {
    id: 3,
    date: 'Feb 4, 2026',
    child: 'Leo Martinez',
    course: 'Minecraft Logic Gates',
    duration: '60 min',
    credits: 55
  },
  {
    id: 4,
    date: 'Feb 3, 2026',
    child: 'Mia Martinez',
    course: 'Mathematics Mastery',
    duration: '60 min',
    credits: 40
  }
])

const totalPages = computed(() =>
  Math.ceil(creditUsage.value.length / perPage)
)

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return creditUsage.value.slice(start, start + perPage)
})

const downloadPDF = () => {
  console.log('Download credit usage PDF')
}
</script>