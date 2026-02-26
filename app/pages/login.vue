<template>
  <div class="min-h-screen flex bg-gray-100">
    
    <!-- Left Section -->
    <div class="w-1/2 flex items-center justify-center bg-white">
      <LoginForm />
    </div>

    <!-- Right Section -->
    <div class="w-1/2 bg-gradient-to-br from-blue-500 to-blue-700 
                flex items-center justify-center text-white p-10">
      
      <div class="max-w-md text-center">
        <h2 class="text-3xl font-bold mb-4">Online Education</h2>
        <p class="opacity-90">
          Join thousands of students learning new skills every day.
        </p>

        <!-- Replace with your image -->
        <img
          src="/images/education.avif"
          class="mt-8 rounded-xl shadow-lg"
        />
      </div>

    </div>

  </div>
</template>

<script setup>
import LoginForm from '@/components/LoginForm.vue'
</script>