<template>
  <div class="flex min-h-screen bg-gray-100">
    <ParentSidebar />
    <div class="flex-1 p-6">
      <slot />
    </div>
  </div>
</template>

<script setup>
import ParentSidebar from '@/components/parent/Sidebar.vue'
</script>