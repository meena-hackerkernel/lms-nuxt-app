<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm space-y-4">

    <!-- Top Info -->
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 rounded-full bg-blue-600 
                  text-white flex items-center justify-center font-bold text-lg">
        {{ child.name.charAt(0) }}
      </div>

      <div>
        <h3 class="font-semibold text-lg">
          {{ child.name }}
        </h3>
        <p class="text-sm text-gray-500">
          Grade {{ child.grade }} • {{ child.age }} years old
        </p>
      </div>
    </div>

    <!-- Progress -->
    <div>
      <div class="flex justify-between text-sm mb-1">
        <span>Academic Progress</span>
        <span class="font-semibold text-blue-600">
          {{ child.progress }}%
        </span>
      </div>

      <div class="w-full bg-gray-200 h-2 rounded-full">
        <div
          class="bg-orange-400 h-2 rounded-full"
          :style="{ width: child.progress + '%' }"
        ></div>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-blue-50 p-3 rounded-xl text-center">
        <p class="text-xs text-gray-500">Learning Hours</p>
        <p class="font-semibold text-blue-600">
          {{ child.hours }}
        </p>
      </div>

      <div class="bg-blue-50 p-3 rounded-xl text-center">
        <p class="text-xs text-gray-500">Completed</p>
        <p class="font-semibold text-blue-600">
          {{ child.completed }}
        </p>
      </div>
    </div>

    <!-- Footer -->
    <button class="text-blue-600 text-sm font-medium hover:underline">
      View Full Profile →
    </button>

  </div>
</template>

<script setup>
defineProps({
  child: Object
})
</script>