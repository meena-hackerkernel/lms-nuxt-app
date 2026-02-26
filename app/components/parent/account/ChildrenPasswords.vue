<template>
  <div class="space-y-6">

    <!-- Header -->
    <div>
      <h2 class="text-2xl font-semibold">
        Manage Children's <span class="text-blue-600">Passwords</span>
      </h2>
      <p class="text-sm text-gray-500 mt-1">
        Reset passwords for your children's accounts. They will be logged out and need to sign in again.
      </p>
    </div>

    <!-- Children List -->
    <div class="space-y-4">
      <div
        v-for="child in paginatedChildren"
        :key="child.id"
        class="flex items-center justify-between bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition"
      >
        <!-- Left Side -->
        <div class="flex items-center gap-4">
          <img
            :src="child.avatar"
            alt="avatar"
            class="w-14 h-14 rounded-full object-cover"
          />

          <div>
            <p class="font-semibold text-gray-800">
              {{ child.name }}
            </p>
            <p class="text-sm text-gray-400">
              ID: {{ child.studentId }}
            </p>
          </div>
        </div>

        <!-- Reset Button -->
        <button
          class="flex items-center gap-2 border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 transition"
          @click="resetPassword(child)"
        >
          <svg xmlns="http://www.w3.org/2000/svg"
               class="h-4 w-4"
               fill="none"
               viewBox="0 0 24 24"
               stroke="currentColor"
               stroke-width="2">
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 11c1.657 0 3 1.343 3 3v3H9v-3c0-1.657 1.343-3 3-3z" />
            <path stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17 11V9a5 5 0 00-10 0v2" />
          </svg>
          Reset Password
        </button>
      </div>

      <div v-if="!paginatedChildren.length" class="text-center py-10 text-gray-400">
        No children found.
      </div>
    </div>

    <!-- Pagination -->
    <div class="flex justify-center items-center gap-2 pt-6">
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

const currentPage = ref(1)
const perPage = 3

const children = ref([
  {
    id: 1,
    name: 'Leo Martinez',
    studentId: 'CH001',
    avatar: 'https://i.pravatar.cc/100?img=12'
  },
  {
    id: 2,
    name: 'Mia Martinez',
    studentId: 'CH002',
    avatar: 'https://i.pravatar.cc/100?img=32'
  },
  {
    id: 3,
    name: 'Emma Martinez',
    studentId: 'CH003',
    avatar: 'https://i.pravatar.cc/100?img=45'
  }
])

const totalPages = computed(() =>
  Math.ceil(children.value.length / perPage)
)

const paginatedChildren = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return children.value.slice(start, start + perPage)
})

const resetPassword = (child) => {
  console.log(`Reset password for ${child.name}`)
  // Connect to API here
}
</script>