<script setup>
const props = defineProps({
  role: {
    type: String,
    default: 'parent'
  }
})

const responseTimes = computed(() => {
  if (props.role === 'tutor') {
    return [
      'Payout issues: 24-48 hours',
      'Technical issues: 12-24 hours',
      'Course review: 48-72 hours',
      'General inquiries: 24-48 hours'
    ]
  }

  return [
    'Academic inquiries: 24-48 hours',
    'Technical issues: 12-24 hours',
    'Billing questions: 24-48 hours',
    'General inquiries: 48-72 hours'
  ]
})
</script>

<template>
  <div class="space-y-6">

    <!-- Contact Information -->
    <div class="bg-white rounded-2xl p-6 shadow-sm border">
      <h3 class="font-semibold text-gray-800 mb-4">
        Contact Information
      </h3>

      <div class="space-y-4 text-sm">

        <div>
          <p class="text-gray-500">Email Support</p>
          <p class="text-blue-600 font-medium">
            support@nextscript.com
          </p>
        </div>

        <div>
          <p class="text-gray-500">Phone Support</p>
          <p class="text-blue-600 font-medium">
            (+555) 123-4567
          </p>
          <p class="text-xs text-gray-400">
            Mon–Fri, 9:00 AM – 6:00 PM EST
          </p>
        </div>

      </div>
    </div>

    <!-- Expected Response Time -->
    <div class="bg-blue-50 rounded-2xl p-6 border border-blue-200">
      <h3 class="font-semibold text-gray-800 mb-4">
        Expected Response Time
      </h3>

      <ul class="space-y-2 text-sm text-gray-600">
        <li
          v-for="(item, index) in responseTimes"
          :key="index"
          class="flex items-start gap-2"
        >
          <span class="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>
          {{ item }}
        </li>
      </ul>
    </div>

    <!-- FAQ Card -->
    <div
      class="bg-gradient-to-br from-blue-600 to-blue-500 
             text-white rounded-2xl p-6 shadow-md"
    >
      <h3 class="font-semibold text-lg mb-2">
        Frequently Asked Questions
      </h3>

      <p class="text-sm opacity-90 mb-4">
        Find quick answers to common questions in our FAQ section.
      </p>

      <NuxtLink
        to="/faq"
        class="inline-block bg-white text-blue-600 
               px-4 py-2 rounded-lg text-sm font-medium"
      >
        View FAQ
      </NuxtLink>
    </div>

  </div>
</template>