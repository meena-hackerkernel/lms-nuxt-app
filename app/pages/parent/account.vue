<template>
  <div class="max-w-5xl mx-auto p-6">
    
    <div class="bg-white rounded-2xl shadow-sm border">

      <!-- Tabs -->
      <div class="flex border-b overflow-x-auto">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          @click="activeTab = tab.name"
          class="px-6 py-4 text-sm font-medium whitespace-nowrap transition"
          :class="activeTab === tab.name
            ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
            : 'text-gray-500 hover:text-gray-700'"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab Content -->
      <div class="p-8">
        <component :is="currentComponent" />
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

import PersonalInformation from '~/components/parent/account/PersonalInformation.vue'
import TransactionHistory from '~/components/parent/account/TransactionHistory.vue'
import CreditUsage from '~/components/parent/account/CreditUsage.vue'
import ChildrenPasswords from '~/components/parent/account/ChildrenPasswords.vue'

const activeTab = ref('personal')

definePageMeta({
  layout: 'parent'
})

const tabs = [
  { name: 'personal', label: 'Personal Information', component: PersonalInformation },
  { name: 'transactions', label: 'Transaction History', component: TransactionHistory },
  { name: 'credits', label: 'Credit Usage', component: CreditUsage },
  { name: 'children', label: "Children's Passwords", component: ChildrenPasswords }
]

const currentComponent = computed(() => {
  return tabs.find(t => t.name === activeTab.value)?.component
})
</script>