<template>
  <div>
    <label class="block text-sm font-medium text-gray-600 mb-2">
      {{ label }}
    </label>
    <input
      :type="type"
      v-model="model"
      class="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: String,
  label: String,
  type: {
    type: String,
    default: 'text'
  }
})

const emit = defineEmits(['update:modelValue'])

const model = computed({
  get: () => props.modelValue,
  set: val => emit('update:modelValue', val)
})
</script>