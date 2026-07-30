<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center px-4">
    <div
      class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <div class="mb-8 text-center">
        <div
          class="mb-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
        >
          PreorderHub
        </div>
        <h1 class="text-2xl font-semibold text-slate-900">
          Masuk ke akun Anda
        </h1>
        <p class="mt-2 text-sm text-slate-600">
          Kelola preorder Anda dengan satu akun yang aman.
        </p>
      </div>

      <Form
        @submit="handleLogin"
        :validation-schema="loginFormSchema"
        class="space-y-6"
      >
        <div class="space-y-2">
          <label for="email" class="block text-sm font-medium text-slate-700"
            >Email</label
          >
          <Field
            id="email"
            name="email"
            type="email"
            autocomplete="email"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="name@example.com"
          />
          <ErrorMessage
            name="email"
            as="span"
            class="block text-sm text-red-500"
          />
        </div>

        <div class="space-y-2">
          <label for="password" class="block text-sm font-medium text-slate-700"
            >Password</label
          >
          <Field
            id="password"
            name="password"
            type="password"
            autocomplete="current-password"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Masukkan password"
          />
          <ErrorMessage
            name="password"
            as="span"
            class="block text-sm text-red-500"
          />
        </div>

        <div
          v-if="authError"
          class="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {{ authError }}
        </div>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:bg-blue-400"
        >
          {{ isSubmitting ? "Memproses..." : "Masuk" }}
        </button>
      </Form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { Form, Field, ErrorMessage } from "vee-validate"
import { loginFormSchema } from "~~/lib/formSchema"

const { $supabase } = useNuxtApp()
const isSubmitting = ref(false)
const authError = ref<string | null>(null)
const router = useRouter()

const handleLogin = async (values: any) => {
  authError.value = null
  isSubmitting.value = true

  try {
    const { data, error } = await $supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    })

    if (error) {
      throw error
    }

    if (!data.session || !data.user) {
      throw new Error("Login gagal. Silakan coba lagi.")
    }

    const roleCheck = await $fetch("/api/auth/role-check", {
      method: "POST",
      body: {
        email: values.email,
      },
    })

    if (roleCheck.isSuspended) {
      await $supabase.auth.signOut()

      return navigateTo("/account-suspended")
    }

    if (!roleCheck || !roleCheck.success) {
      throw new Error("Role check gagal. Silakan hubungi administrator.")
    }

    const redirectTo = roleCheck.isSuperAdmin ? "/super-admin" : "/dashboard"

    await navigateTo(redirectTo, { replace: true })
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : "Terjadi kesalahan saat login. Silakan coba lagi."

    authError.value = message
    console.error("Login failed:", error)
  } finally {
    isSubmitting.value = false
  }
}

// handlesuspended
</script>
