<script setup>
definePageMeta({
  layout: 'parent'
})
</script>

<template>
  <div class="grid grid-cols-3 gap-6">
    
    <div class="col-span-2">
      <SupportForm role="parent" />
    </div>

    <div>
      <SupportSidebar role="parent" />
    </div>

  </div>
</template>