<template>
  <div class="min-h-screen bg-gray-50">

```
<!-- Hero Section -->
<section class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 px-6">
  <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

    <div>
      <h1 class="text-4xl md:text-5xl font-bold leading-tight mb-6">
        Learn Without Limits 🚀
      </h1>
      <p class="text-lg opacity-90 mb-6">
        Join thousands of students improving their skills through our modern learning platform.
      </p>

      <div class="flex gap-4">
        <NuxtLink
          to="/login"
          class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          Get Started
        </NuxtLink>

        <NuxtLink
          to="/courses"
          class="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600"
        >
          Browse Courses
        </NuxtLink>
      </div>
    </div>

    <img
      src="/images/education.avif"
      class="rounded-xl shadow-lg"
    />

  </div>
</section>

<!-- Features -->
<section class="py-16 px-6">
  <div class="max-w-6xl mx-auto text-center mb-12">
    <h2 class="text-3xl font-bold">Why Choose Our LMS?</h2>
  </div>

  <div class="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

    <div class="bg-white p-6 rounded-xl shadow text-center">
      <h3 class="font-semibold text-lg mb-2">Interactive Learning</h3>
      <p class="text-gray-500 text-sm">
        Engaging courses designed by experts.
      </p>
    </div>

    <div class="bg-white p-6 rounded-xl shadow text-center">
      <h3 class="font-semibold text-lg mb-2">Track Progress</h3>
      <p class="text-gray-500 text-sm">
        Monitor learning journey in real-time.
      </p>
    </div>

    <div class="bg-white p-6 rounded-xl shadow text-center">
      <h3 class="font-semibold text-lg mb-2">Expert Mentors</h3>
      <p class="text-gray-500 text-sm">
        Learn from industry professionals.
      </p>
    </div>

  </div>
</section>

<!-- Call To Action -->
<section class="bg-blue-600 text-white text-center py-16 px-6">
  <h2 class="text-3xl font-bold mb-4">
    Start Your Learning Journey Today
  </h2>
  <NuxtLink
    to="/login"
    class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
  >
    Join Now
  </NuxtLink>
</section>
```

  </div>
</template>
