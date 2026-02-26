<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm">
    <h3 class="font-semibold mb-4">Weekly Proficiency Trend</h3>
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend
} from 'chart.js'

import { Line } from 'vue-chartjs'

ChartJS.register(
  Title,
  Tooltip,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend
)

const chartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Leo',
      data: [70, 75, 90, 72, 85, 88, 92],
      borderColor: '#2563eb',
      backgroundColor: '#2563eb'
    },
    {
      label: 'Mia',
      data: [68, 73, 80, 65, 78, 90, 95],
      borderColor: '#60a5fa',
      backgroundColor: '#60a5fa'
    }
  ]
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false
}
</script>

<style scoped>
div {
  height: 300px;
}
</style>