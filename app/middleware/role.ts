export default defineNuxtRouteMiddleware((to) => {
  const user = useState<any>('user')

  const role = user.value?.role

  if (!role) return navigateTo('/login')

  if (!to.path.startsWith(`/${role}`)) {
    return navigateTo(`/${role}/dashboard`)
  }
})