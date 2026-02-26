<template>
  <div class="w-64 bg-white p-6 flex flex-col justify-between shadow-sm">

    <div>
      <h1 class="text-xl font-bold text-blue-600 mb-8">
        NUXT JS
      </h1>

      <nav class="space-y-2">

        <NuxtLink
          to="/parent/dashboard"
          class="block px-4 py-2 rounded-lg"
          active-class="bg-blue-100 text-blue-600"
        >
          Dashboard
        </NuxtLink>

        <NuxtLink
          to="/parent/my-children"
          class="block px-4 py-2 rounded-lg"
          active-class="bg-blue-100 text-blue-600"
        >
          My children
        </NuxtLink>

        <NuxtLink
          to="/parent/courses"
          class="block px-4 py-2 rounded-lg"
          active-class="bg-blue-100 text-blue-600"
        >
          Browse courses
        </NuxtLink>

        <NuxtLink
          to="/parent/schedule"
          class="block px-4 py-2 rounded-lg"
          active-class="bg-blue-100 text-blue-600"
        >
          Family schedule
        </NuxtLink>

      </nav>
    </div>

    <div class="space-y-4">
           <NuxtLink
          to="/parent/support"
          class="block px-4 py-2 rounded-lg"
          active-class="bg-blue-100 text-blue-600"
        >
         Support
        </NuxtLink>

             <NuxtLink
          to="/parent/account"
          class="block px-4 py-2 rounded-lg"
          active-class="bg-blue-100 text-blue-600"
        >
         Profile
        </NuxtLink>

    <button
  @click="logout"
  class="text-red-500 text-left px-4 py-2 hover:bg-red-50 rounded-lg"
>
  Logout
</button>
    </div>

  </div>
</template>

<script setup>
const logout = () => {
  navigateTo('/')
}
</script>