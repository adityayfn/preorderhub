<template>
  <div class="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">
    <Alert :alert="alert" />

    <div class="mx-auto max-w-7xl space-y-6">
      <SuperAdminHeader />

      <SuperAdminStatsCard
        :total="stats.total"
        :active="stats.active"
        :admin="stats.admin"
      />

      <section class="flex flex-col gap-6 xl:flex-row">
        <div
          class="flex-1 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
        >
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-semibold text-slate-900">
                Daftar Pengguna
              </h2>
              <p class="text-sm text-slate-500">
                Total {{ users.length }} user terdaftar
              </p>
            </div>
            <span
              class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600"
            >
              {{ users.length }}
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm">
              <thead class="bg-slate-50 text-slate-600">
                <tr>
                  <th class="px-3 py-2 font-medium">Nama</th>
                  <th class="px-3 py-2 font-medium">Email</th>
                  <th class="px-3 py-2 font-medium">Role</th>
                  <th class="px-3 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="user in users"
                  :key="user.id"
                  class="cursor-pointer border-t border-slate-100 transition hover:bg-slate-50"
                  @click="selectUser(user.id)"
                >
                  <td class="px-3 py-3 font-medium text-slate-900">
                    {{ user.name }}
                  </td>
                  <td class="px-3 py-3 text-slate-600">{{ user.email }}</td>
                  <td class="px-3 py-3">
                    <span
                      class="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-700"
                    >
                      {{ formatRole(user.role) }}
                    </span>
                  </td>
                  <td class="px-3 py-3">
                    <span
                      class="rounded-full px-2.5 py-1 text-xs font-medium"
                      :class="
                        user.status === 'ACTIVE'
                          ? 'bg-emerald-100 text-emerald-700'
                          : user.status === 'SUSPENDED'
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-amber-100 text-amber-700'
                      "
                    >
                      {{ formatStatus(user.status) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="flex w-full flex-col gap-6 xl:max-w-90">
          <div class="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 class="text-lg font-semibold text-slate-900">Tambah User</h2>

            <Form
              @submit="addCustomer"
              :validation-schema="addCustomerSchema"
              class="mt-4 space-y-3"
            >
              <div class="space-y-2">
                <label
                  for="name"
                  class="block text-sm font-medium text-slate-700"
                  >Name</label
                >
                <Field
                  id="name"
                  name="name"
                  type="text"
                  autocomplete="name"
                  class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="Masukkan nama"
                />
                <ErrorMessage
                  name="name"
                  as="span"
                  class="block text-sm text-red-500"
                />
              </div>
              <div class="space-y-2">
                <label
                  for="whatsapp"
                  class="block text-sm font-medium text-slate-700"
                  >Whatsapp</label
                >
                <Field
                  id="whatsapp"
                  name="whatsapp"
                  type="text"
                  class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="Masukkan nomer"
                />
                <ErrorMessage
                  name="whatsapp"
                  as="span"
                  class="block text-sm text-red-500"
                />
              </div>
              <div class="space-y-2">
                <label
                  for="email"
                  class="block text-sm font-medium text-slate-700"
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
                <label
                  for="password"
                  class="block text-sm font-medium text-slate-700"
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

              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:bg-blue-400 cursor-pointer"
              >
                {{ isSubmitting ? "Memproses..." : "Simpan User" }}
              </button>
            </Form>
          </div>
        </div>
      </section>

      <div class="flex justify-center items-center">
        <button
          class="bg-rose-500 p-3 border-none text-white rounded-2xl hover:bg-rose-600 cursor-pointer"
          @click="handleLogout()"
        >
          Logout
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ErrorMessage, Field, Form, type SubmissionContext } from "vee-validate"

import { addCustomerSchema } from "~~/lib/formSchema"
import * as yup from "yup"

const { $supabase } = useNuxtApp()
const isSubmitting = ref(false)
const { alert, clearAlert, showAlert } = useAlert()

interface UserListItem {
  id: string
  name: string
  email: string
  role: "ADMIN" | "SUPER_ADMIN"
  status: "ACTIVE" | "SUSPENDED"
}

const users = useState<UserListItem[]>("super-admin-users", () => [])

onMounted(async () => {
  await getUsers()
})

const getUsers = async () => {
  const res = await $fetch<{ success: boolean; data?: UserListItem[] }>(
    "/api/super-admin/users",
  )

  users.value = res.data ?? []
}

const addCustomer = async (values: any, actions: SubmissionContext) => {
  isSubmitting.value = true
  clearAlert()

  try {
    const { data, error } = await $supabase.auth.signUp({
      email: values.email,
      password: values.password,
    })

    if (error) {
      showAlert("error", "Gagal membuat akun", error.message)
      return
    }

    const res = await $fetch("/api/super-admin/new-user", {
      method: "POST",
      body: {
        name: values.name,
        email: values.email,
        whatsapp: values.whatsapp,
      },
    })

    if (res.success) {
      actions.resetForm()
      await getUsers()
      showAlert("success", "Berhasil", "User berhasil ditambahkan")
    }
  } catch {
    showAlert("error", "Gagal menambahkan user", "Server Error")
  } finally {
    isSubmitting.value = false
  }
}
const router = useRouter()

const handleLogout = async () => {
  await $supabase.auth.signOut()

  router.push("/auth")
}

const stats = computed(() => ({
  total: users.value.length,
  active: users.value.filter((user) => user.status === "ACTIVE").length,
  admin: users.value.filter((user) => user.role === "ADMIN").length,
}))

function selectUser(id: string) {
  // selectedUserId.value = id
  navigateTo(`/super-admin/detail-user/${id}`)
}

function formatRole(role: string) {
  return role === "SUPER_ADMIN" ? "Super Admin" : "Admin"
}

function formatStatus(status: string) {
  return status === "ACTIVE" ? "Active" : "Suspended"
}
</script>
