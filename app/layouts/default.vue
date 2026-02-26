<template>
  <div>
    <header style="padding: 10px; background: #eee;">
      <NuxtLink to="/">Home</NuxtLink> |
      <NuxtLink to="/login">Login</NuxtLink>
    </header>

    <main style="padding: 20px;">
      <slot />
    </main>

    <footer style="padding: 10px; background: #eee;">
      My Nuxt App © 2026
    </footer>
  </div>
</template>
