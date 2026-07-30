<template>
  <div class="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">
    <Alert :alert="alert" />

    <div class="mx-auto max-w-7xl space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <NuxtLink
            to="/super-admin"
            class="text-sm font-medium text-blue-600 transition hover:text-blue-700"
          >
            ← Kembali ke daftar user
          </NuxtLink>
          <h1 class="mt-2 text-2xl font-semibold text-slate-900">
            Detail User
          </h1>
        </div>
      </div>

      <SuperAdminDetailUserHeader :user="user" :products="products" />

      <SuperAdminDetailUserAccountInformation
        v-if="user"
        :user="user"
        :products="products"
        v-model="isConfirmModalOpen"
      />

      <ConfirmationModal
        v-model="isConfirmModalOpen"
        :title="
          user?.status === 'ACTIVE' ? 'Nonaktifkan User?' : 'Aktifkan User?'
        "
        :description="
          user?.status === 'ACTIVE'
            ? 'User tidak akan dapat login ke dashboard sampai diaktifkan kembali.'
            : 'User akan kembali dapat login dan mengakses dashboard.'
        "
        :confirm-text="user?.status === 'ACTIVE' ? 'Nonaktifkan' : 'Aktifkan'"
        :danger="user?.status === 'ACTIVE'"
        @confirm="suspendedUser"
      />

      <SuperAdminDetailUserProducts :products="product" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Prisma, Product, User } from "@prisma/client"
import { computed } from "vue"

onMounted(async () => {
  await getUser()
})

type UserWithProducts = Prisma.UserGetPayload<{
  include: {
    products: true
  }
}>
const route = useRoute()
const isConfirmModalOpen = ref<boolean>(false)
const user = ref<UserWithProducts | null>(null)
const product = ref<Product[]>([])

const getUser = async () => {
  const res = await $fetch<{
    success: boolean
    message: string
    data: UserWithProducts | null
  }>(`/api/super-admin/users/${route.params.id}`)

  user.value = res.data
  product.value = res.data?.products ?? []
}

const products = computed<Product[]>(() => {
  return product.value.filter((item) => item.userId === user.value?.id)
})

const { showAlert, alert, clearAlert } = useAlert()

const suspendedUser = async () => {
  clearAlert()

  try {
    const newStatus = user.value?.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE"

    const res = await $fetch<{
      success: boolean
      message: string
      data: UserWithProducts
    }>(`/api/super-admin/users/${route.params.id}`, {
      method: "PATCH",
      body: {
        status: newStatus,
      },
    })

    if (!res.success) {
      throw new Error(res.message)
    }

    await getUser()

    showAlert(
      "success",
      "Status diperbarui",
      `User berhasil ${
        newStatus === "SUSPENDED" ? "dinonaktifkan" : "diaktifkan kembali"
      }.`,
    )
  } catch (error) {
    console.error(error)

    showAlert(
      "error",
      "Gagal memperbarui user",
      "Terjadi kesalahan pada server.",
    )
  }
}
</script>
