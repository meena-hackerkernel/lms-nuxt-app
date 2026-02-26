<script setup>
const email = ref('')
const password = ref('')
const name = ref('')
const router = useRouter()

const register = async () => {
  try {
    await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        password: password.value
      }
    })

    router.push('/dashboard')
  } catch (err) {
    alert('Login failed')
  }
}
</script>

<template>
  <div>
    <h1>Register</h1>
    <input v-model="name" placeholder="Name" />
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
    <button @click="register">Register</button>
  </div>
</template>
