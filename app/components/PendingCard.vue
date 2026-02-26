<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm">
    <h3 class="font-semibold mb-4">Pending Authorizations</h3>

    <div class="grid grid-cols-3 gap-4">

      <div class="border p-4 rounded-xl">
        <h4 class="font-semibold text-blue-600">Leo</h4>
        <p class="text-sm text-gray-500">
          Intro to Python
        </p>

        <div class="flex gap-2 mt-4">
          <button class="flex-1 bg-blue-600 text-white py-1 rounded-lg">
            Approve
          </button>
          <button class="flex-1 border border-red-500 text-red-500 py-1 rounded-lg">
            Reject
          </button>
        </div>
      </div>

      <div class="border p-4 rounded-xl">
        <h4 class="font-semibold text-blue-600">Mia</h4>
        <p class="text-sm text-gray-500">
          Digital Art Workshop
        </p>

        <div class="flex gap-2 mt-4">
          <button class="flex-1 bg-blue-600 text-white py-1 rounded-lg">
            Approve
          </button>
          <button class="flex-1 border border-red-500 text-red-500 py-1 rounded-lg">
            Reject
          </button>
        </div>
      </div>

    </div>
  </div>
</template>