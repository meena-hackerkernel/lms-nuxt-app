<script setup>
const props = defineProps({
  role: {
    type: String,
    default: 'parent'
  }
})

const selectedType = ref('General')
const subject = ref('')
const description = ref('')

const types = [
  'Academic',
  'Billing',
  'Technical',
  'General'
]

const submitForm = () => {
  console.log({
    role: props.role,
    type: selectedType.value,
    subject: subject.value,
    description: description.value
  })

  alert('Inquiry submitted!')
}
</script>

<template>
  <div class="bg-white p-6 rounded-2xl shadow-sm border">

    <h2 class="text-xl font-semibold mb-6">
      Submit an Inquiry
    </h2>

    <!-- Inquiry Type -->
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div
        v-for="type in types"
        :key="type"
        @click="selectedType = type"
        class="border rounded-xl p-4 cursor-pointer"
        :class="selectedType === type
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-200'"
      >
        <h3 class="font-medium">{{ type }}</h3>
      </div>
    </div>

    <!-- Subject -->
    <div class="mb-4">
      <input
        v-model="subject"
        type="text"
        placeholder="Brief summary of your inquiry"
        class="w-full border rounded-lg px-4 py-2"
      />
    </div>

    <!-- Description -->
    <div class="mb-6">
      <textarea
        v-model="description"
        rows="5"
        placeholder="Please provide detailed information..."
        class="w-full border rounded-lg px-4 py-2"
      ></textarea>
    </div>

    <button
      @click="submitForm"
      class="w-full bg-blue-600 text-white py-3 rounded-lg"
    >
      Submit Inquiry
    </button>

  </div>
</template>