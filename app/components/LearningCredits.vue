<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm space-y-4">
    <h3 class="font-semibold">Learning Credits</h3>

    <div class="bg-blue-50 p-4 rounded-xl">
      <p class="text-sm text-gray-500">Current Balance</p>
      <h2 class="text-2xl font-bold text-blue-600">
        1,200 Credits
      </h2>
    </div>

    <div class="flex gap-4">
      <div class="flex-1 bg-gray-100 p-3 rounded-lg text-center">
        <p class="text-sm text-gray-500">Used</p>
        <p class="font-semibold">400</p>
      </div>
      <div class="flex-1 bg-gray-100 p-3 rounded-lg text-center">
        <p class="text-sm text-gray-500">Remaining</p>
        <p class="font-semibold">800</p>
      </div>
    </div>

    <button class="w-full bg-blue-600 text-white py-2 rounded-lg">
      Buy Credits
    </button>
  </div>
</template>