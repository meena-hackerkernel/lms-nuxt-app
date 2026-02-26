<template>
  <div class="space-y-10">

    <!-- Personal Info -->
    <div>
      <h2 class="text-xl font-semibold mb-1">
        Personal <span class="text-blue-600">Information</span>
      </h2>
      <p class="text-sm text-gray-500 mb-6">
        Please provide your personal information below to complete your profile
      </p>

      <div class="grid md:grid-cols-2 gap-6">
        <Input label="Full Name" v-model="form.firstName" />
        <Input label="Last Name" v-model="form.lastName" />
        <Input label="Email Address" v-model="form.email" class="md:col-span-2" />
        <Input label="Phone Number" v-model="form.phone" />
        <Input label="Account Role" v-model="form.role" />
      </div>
    </div>

    <!-- Change Password -->
    <div>
      <h2 class="text-xl font-semibold mb-1">
        Change Your <span class="text-blue-600">Password</span>
      </h2>
      <p class="text-sm text-gray-500 mb-6">
        You can reset your password from here. Choose the best password.
      </p>

      <div class="grid md:grid-cols-3 gap-6">
        <Input type="password" label="Current Password" v-model="password.current" />
        <Input type="password" label="New Password" v-model="password.new" />
        <Input type="password" label="Re-type New Password" v-model="password.confirm" />
      </div>

      <div class="mt-6 flex justify-end">
        <button class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Update Password
        </button>
      </div>
    </div>

    <!-- Delete Account -->
    <div>
      <h2 class="text-xl font-semibold mb-3">
        Delete <span class="text-red-500">Account</span>
      </h2>
      <p class="text-sm text-gray-500 mb-4">
        You can delete your account from here. This action is permanent and cannot be undone.
      </p>

      <div class="border border-orange-300 bg-orange-50 p-6 rounded-xl text-sm space-y-2">
        <p class="font-medium">Warning: This action cannot be undone</p>
        <ul class="list-disc pl-5 text-gray-600 space-y-1">
          <li>All children profiles will be permanently deleted</li>
          <li>All course enrollments and progress will be lost</li>
          <li>Remaining credits will be forfeited</li>
          <li>Transaction history will be permanently deleted</li>
        </ul>
      </div>

      <div class="mt-6 flex justify-end">
        <button class="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
          Delete My Account
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { reactive } from 'vue'
import Input from '~/components/ui/Input.vue'

const form = reactive({
  firstName: 'Maietry',
  lastName: 'Thompson',
  email: 'maietry.thompson@email.com',
  phone: '+1 (555) 987-6543',
  role: 'Parent'
})

const password = reactive({
  current: '',
  new: '',
  confirm: ''
})
</script>