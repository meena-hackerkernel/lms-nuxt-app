<template>
  <div class="space-y-6">

    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h2 class="text-2xl font-semibold">
          Transaction <span class="text-blue-600">History</span>
        </h2>
        <p class="text-sm text-gray-500 mt-1">
          Your transaction history is listed below for your reference.
        </p>
      </div>

      <button
        class="flex items-center gap-2 border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 transition"
        @click="downloadPDF"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none"
          viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
        </svg>
        Download PDF
      </button>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-2xl border shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead class="bg-gray-50 text-gray-600">
            <tr>
              <th class="px-6 py-4 text-left font-medium">Transaction ID</th>
              <th class="px-6 py-4 text-left font-medium">Date</th>
              <th class="px-6 py-4 text-left font-medium">Amount</th>
              <th class="px-6 py-4 text-left font-medium">Credits</th>
              <th class="px-6 py-4 text-left font-medium">Method</th>
              <th class="px-6 py-4 text-left font-medium">Status</th>
            </tr>
          </thead>

          <tbody class="divide-y">
            <tr
              v-for="transaction in transactions"
              :key="transaction.id"
              class="hover:bg-gray-50 transition"
            >
              <td class="px-6 py-4 font-medium text-gray-700">
                {{ transaction.id }}
              </td>

              <td class="px-6 py-4 text-gray-500">
                {{ transaction.date }}
              </td>

              <td class="px-6 py-4 font-semibold text-gray-700">
                ${{ transaction.amount }}
              </td>

              <td class="px-6 py-4 font-semibold text-blue-600">
                {{ transaction.credits }}
              </td>

              <td class="px-6 py-4 text-gray-500">
                {{ transaction.method }}
              </td>

              <td class="px-6 py-4">
                <span
                  class="px-3 py-1 rounded-full text-xs font-medium"
                  :class="statusClass(transaction.status)"
                >
                  {{ transaction.status }}
                </span>
              </td>
            </tr>

            <tr v-if="!transactions.length">
              <td colspan="6" class="text-center py-8 text-gray-400">
                No transactions found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const transactions = ref([
  {
    id: 'TRX001',
    date: 'Feb 1, 2026',
    amount: '99.99',
    credits: 1000,
    method: 'Credit Card',
    status: 'Completed'
  },
  {
    id: 'TRX002',
    date: 'Jan 15, 2026',
    amount: '49.99',
    credits: 500,
    method: 'PayPal',
    status: 'Completed'
  },
  {
    id: 'TRX003',
    date: 'Dec 28, 2025',
    amount: '149.99',
    credits: 1500,
    method: 'Credit Card',
    status: 'Completed'
  }
])

const statusClass = (status) => {
  switch (status) {
    case 'Completed':
      return 'bg-green-100 text-green-600'
    case 'Pending':
      return 'bg-yellow-100 text-yellow-600'
    case 'Failed':
      return 'bg-red-100 text-red-600'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

const downloadPDF = () => {
  // Replace with real API call later
  console.log('Download PDF clicked')
}
</script>