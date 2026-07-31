<template>
  <div class="flex flex-col gap-6 xl:flex-row xl:items-start">
    <!-- Ringkasan Profil -->
    <div
      class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 xl:w-[40%]"
    >
      <h2 class="text-lg font-semibold text-slate-900">Ringkasan Profil</h2>
      <DashboardUserProfile :user="user" />
    </div>

    <!-- Area Update (Di-split menjadi 2 Card terpisah) -->
    <div class="flex flex-1 flex-col gap-6">
      <!-- FORM 1: UBAH NAMA -->
      <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 class="text-lg font-semibold text-slate-900">Informasi Diri</h2>
        <p class="mt-1 text-sm text-slate-500">
          Perbarui nama tampilan akun Anda.
        </p>

        <Form
          @submit="handleNameUpdate"
          :validation-schema="nameSchema"
          v-slot="{ meta }"
          class="mt-6 space-y-4"
        >
          <div class="space-y-2">
            <label for="name" class="block text-sm font-medium text-slate-700"
              >Nama
            </label>
            <Field
              id="name"
              name="name"
              type="text"
              :value="user?.name"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="Masukkan nama"
            />
            <ErrorMessage
              name="name"
              as="span"
              class="block text-sm text-rose-500"
            />
          </div>

          <div class="flex justify-end pt-2">
            <button
              type="submit"
              :disabled="isSavingName || !meta.dirty"
              class="rounded-2xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
            >
              {{ isSavingName ? "Menyimpan..." : "Simpan Nama" }}
            </button>
          </div>
        </Form>
      </div>

      <!-- FORM 2: UBAH PASSWORD -->
      <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 class="text-lg font-semibold text-slate-900">Ubah Password</h2>
        <p class="mt-1 text-sm text-slate-500">
          Amankan akun Anda dengan mengganti password secara berkala.
        </p>

        <Form
          @submit="handlePasswordUpdate"
          :validation-schema="passwordSchema"
          v-slot="{ resetForm }"
          class="mt-6 space-y-4"
        >
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <!-- Password Baru -->
            <div class="space-y-2">
              <label
                for="password"
                class="block text-sm font-medium text-slate-700"
                >Password Baru</label
              >
              <Field
                id="password"
                name="password"
                type="password"
                class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="••••••••"
              />
              <ErrorMessage
                name="password"
                as="span"
                class="block text-sm text-rose-500"
              />
            </div>

            <!-- Konfirmasi Password -->
            <div class="space-y-2">
              <label
                for="confirmPassword"
                class="block text-sm font-medium text-slate-700"
                >Konfirmasi Password</label
              >
              <Field
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="••••••••"
              />
              <ErrorMessage
                name="confirmPassword"
                as="span"
                class="block text-sm text-rose-500"
              />
            </div>
          </div>

          <div class="flex justify-end pt-2">
            <button
              type="submit"
              :disabled="isSavingPassword"
              class="rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {{ isSavingPassword ? "Memproses..." : "Update Password" }}
            </button>
          </div>
        </Form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { ErrorMessage, Field, Form } from "vee-validate"

import { nameSchema, passwordSchema } from "~~/lib/formSchema"

const props = defineProps<{ user: any }>()
const emit = defineEmits(["refresh"])

const { alert, showAlert } = useAlert()
const isSavingName = ref(false)
const isSavingPassword = ref(false)

// 1. Aksi Update Nama Saja
const handleNameUpdate = async (values: any, actions: any) => {
  isSavingName.value = true
  try {
    const { $supabase } = useNuxtApp()

    // 0. Pastikan token divalidasi/disegarkan dulu oleh server Supabase
    const {
      data: { user },
      error: userError,
    } = await $supabase.auth.getUser()

    if (userError || !user) {
      showAlert(
        "error",
        "Sesi Habis",
        "Silakan muat ulang halaman atau login ulang.",
      )
      return
    }

    // 1. Ambil token user yang sedang aktif dan valid
    const {
      data: { session },
    } = await $supabase.auth.getSession()
    const token = session?.access_token

    if (!token) {
      showAlert("error", "Gagal", "Token autentikasi tidak ditemukan.")
      return
    }

    // 2. Kirim request dengan header Authorization
    await $fetch("/api/dashboard/update-name", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`, // Kirim token ke backend
      },
      body: { name: values.name },
    })

    showAlert("success", "Berhasil", "Nama berhasil diperbarui.")
    emit("refresh")
    actions.resetForm({
      values: {
        name: values.name,
      },
    })
  } catch (error: any) {
    showAlert(
      "error",
      "Gagal",
      error?.data?.statusMessage || "Gagal memperbarui nama.",
    )
  } finally {
    isSavingName.value = false
  }
}

// 2. Aksi Update Password Saja
const handlePasswordUpdate = async (values: any, actions: any) => {
  isSavingPassword.value = true

  try {
    const { $supabase } = useNuxtApp()

    // 0. Validasi dan pastikan sesi masih segar ke server Supabase
    const {
      data: { user },
      error: userError,
    } = await $supabase.auth.getUser()

    if (userError || !user) {
      showAlert(
        "error",
        "Sesi Habis",
        "Silakan muat ulang halaman atau login ulang.",
      )
      return
    }

    // 1. Ambil token dari sesi yang sedang aktif
    const {
      data: { session },
    } = await $supabase.auth.getSession()
    const token = session?.access_token

    if (!token) {
      showAlert("error", "Gagal", "Token autentikasi tidak ditemukan.")
      return
    }

    // 2. Tembak API backend Anda sendiri
    await $fetch("/api/dashboard/update-password", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: { password: values.password },
    })

    showAlert("success", "Berhasil", "Password berhasil diubah.")

    // 3. Reset form agar tombol kembali disabled (meta.dirty = false)
    actions.resetForm()
  } catch (error: any) {
    showAlert(
      "error",
      "Gagal",
      error?.data?.statusMessage || "Gagal memperbarui password.",
    )
  } finally {
    isSavingPassword.value = false
  }
}
</script>
