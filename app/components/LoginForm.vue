<template>
  <div class="w-full max-w-md">
    
    <h1 class="text-3xl font-bold mb-2">
      Welcome <span class="text-blue-600">Back!</span>
    </h1>
    <p class="text-gray-500 mb-8">
      Please enter your details to login
    </p>

    <form class="space-y-5"  @submit.prevent="handleLogin">
      
      <!-- Email -->
      <div>
        <label class="block text-sm mb-1">Email or Phone</label>
        <input
          type="text"
          placeholder="Enter email or phone"
          class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <!-- Password -->
      <div>
        <label class="block text-sm mb-1">Password</label>
        <input
          type="password"
          placeholder="********"
          class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <!-- Options -->
      <div class="flex justify-between text-sm">
        <label class="flex items-center gap-2">
          <input type="checkbox" />
          Remember me
        </label>
        <a href="#" class="text-blue-600 hover:underline">
          Forgot password?
        </a>
      </div>

      <!-- Login Button -->
      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Log in
      </button>

      <!-- Divider -->
      <div class="flex items-center gap-3">
        <div class="flex-1 h-px bg-gray-300"></div>
        <span class="text-gray-400 text-sm">Or</span>
        <div class="flex-1 h-px bg-gray-300"></div>
      </div>

      <!-- Social Buttons -->
      <div class="flex gap-4">
        <button class="flex-1 border py-2 rounded-lg hover:bg-gray-50">
          Google
        </button>
        <button class="flex-1 border py-2 rounded-lg hover:bg-gray-50">
          Facebook
        </button>
      </div>

      <p class="text-sm text-center mt-4">
        Don’t have an account?
        <a href="#" class="text-blue-600 font-medium hover:underline">
          Sign up here
        </a>
      </p>

    </form>
  </div>
</template>

<script setup>
const handleLogin = () => {
  // your login API call will go here later

  // redirect after login
  navigateTo('/parent/dashboard')
}
</script>