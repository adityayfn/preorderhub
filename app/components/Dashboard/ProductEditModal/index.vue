<template>
  <div
    v-if="modelValue"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
  >
    <div
      class="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
    >
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Edit Produk</h2>
          <p class="text-sm text-slate-500">
            Perbarui informasi produk preorder Anda.
          </p>
        </div>

        <button
          class="rounded-xl p-2 text-slate-500 hover:bg-slate-100 cursor-pointer"
          @click="$emit('update:modelValue', false)"
        >
          ✕
        </button>
      </div>

      <Form
        :initial-values="initialValues"
        :validation-schema="updateProductSchema"
        @submit="submit"
        @invalid-submit="submitInvalid"
        v-slot="{ values }"
        class="space-y-5"
      >
        <!-- Baris 1: Judul & Harga -->
        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700"
              >Judul Produk</label
            >
            <Field
              name="title"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="Masukkan judul produk"
            />
            <ErrorMessage
              name="title"
              class="mt-1 block text-sm text-rose-500"
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700"
              >Harga (Rp)</label
            >
            <Field
              name="price"
              type="number"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="0"
            />
            <ErrorMessage
              name="price"
              class="mt-1 block text-sm text-rose-500"
            />
          </div>
        </div>

        <!-- Baris Warna Produk (Tag Input) -->
        <div class="space-y-2">
          <label class="block text-sm font-medium text-slate-700"
            >Warna Produk</label
          >
          <div
            class="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-300 bg-slate-50 p-3"
          >
            <!-- Badge Daftar Warna -->
            <span
              v-for="(color, index) in productColors"
              :key="index"
              class="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700"
            >
              {{ color }}
              <button
                type="button"
                @click="removeColor(index)"
                class="text-blue-500 hover:text-blue-900 font-bold cursor-pointer"
              >
                &times;
              </button>
            </span>

            <!-- Input Ketik Warna lalu Enter -->
            <input
              type="text"
              v-model="currentColorInput"
              @keydown.enter.prevent="addColor"
              placeholder="Ketik warna lalu Enter..."
              class="flex-1 bg-transparent px-2 py-1 text-sm outline-none text-slate-900 min-w-[150px]"
            />
          </div>
          <p class="text-xs text-slate-400">
            Tekan Enter setelah mengetik tiap warna untuk menambahkannya.
          </p>
        </div>

        <!-- Baris 2: Deskripsi -->
        <div>
          <label class="mb-2 block text-sm font-medium text-slate-700"
            >Deskripsi</label
          >
          <Field
            as="textarea"
            name="description"
            rows="4"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Tuliskan detail deskripsi produk..."
          />
          <ErrorMessage
            name="description"
            class="mt-1 block text-sm text-rose-500"
          />
        </div>

        <!-- Baris 3: Deadline & Status -->
        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700"
              >Deadline</label
            >
            <Field
              name="deadline"
              type="date"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <ErrorMessage
              name="deadline"
              class="mt-1 block text-sm text-rose-500"
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700"
              >Status</label
            >
            <Field
              as="select"
              name="status"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="CLOSED">CLOSED</option>
            </Field>
            <ErrorMessage
              name="status"
              class="mt-1 block text-sm text-rose-500"
            />
          </div>
        </div>

        <!-- Baris 4: Metode Pembayaran & DP % -->
        <div class="grid gap-4 md:grid-cols-2">
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700"
              >Metode Pembayaran</label
            >
            <Field
              as="select"
              name="paymentMode"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="FULL_PAYMENT">Full Payment</option>
              <option value="DOWN_PAYMENT">Down Payment (DP)</option>
            </Field>
            <ErrorMessage
              name="paymentMode"
              class="mt-1 block text-sm text-rose-500"
            />
          </div>

          <!-- Field DP% hanya muncul jika paymentMode bernilai 'FULL_OR_DP' -->
          <div v-if="values.paymentMode === 'DOWN_PAYMENT'">
            <label class="mb-2 block text-sm font-medium text-slate-700"
              >DP %</label
            >
            <Field
              name="dpPercent"
              type="number"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              placeholder="Contoh: 50"
            />
            <ErrorMessage
              name="dpPercent"
              class="mt-1 block text-sm text-rose-500"
            />
          </div>
        </div>

        <!-- Baris 5: Informasi Rekening Bank -->
        <div>
          <label class="mb-2 block text-sm font-medium text-slate-700"
            >Informasi Rekening Pembayaran</label
          >
          <div class="grid gap-4 md:grid-cols-3">
            <div>
              <Field
                name="bankName"
                placeholder="Nama Bank (Cth: BCA)"
                class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
              <ErrorMessage
                name="bankName"
                class="mt-1 block text-xs text-rose-500"
              />
            </div>

            <div>
              <Field
                name="bankAccount"
                placeholder="Nomor Rekening"
                class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
              <ErrorMessage
                name="bankAccount"
                class="mt-1 block text-xs text-rose-500"
              />
            </div>

            <div>
              <Field
                name="bankOwner"
                placeholder="Pemilik Rekening"
                class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
              <ErrorMessage
                name="bankOwner"
                class="mt-1 block text-xs text-rose-500"
              />
            </div>
          </div>
        </div>

        <!-- Bagian Upload Gambar -->
        <div class="space-y-2">
          <label class="block text-sm font-medium text-slate-700"
            >Gambar Produk</label
          >

          <label
            v-if="imagePreview == null"
            for="product-image"
            class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-blue-500 hover:bg-blue-50"
          >
            <svg
              class="mb-2 h-8 w-8 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M7 16V4m0 0L3 8m4-4l4 4m6 8v4m0 0l4-4m-4 4l-4-4"
              />
            </svg>
            <p class="text-sm font-medium text-slate-700">
              Klik untuk memilih gambar
            </p>
            <p class="mt-0.5 text-xs text-slate-400">
              PNG, JPG, WEBP hingga 5MB
            </p>
          </label>

          <input
            id="product-image"
            type="file"
            accept="image/*"
            class="hidden"
            @change="imageChange"
            ref="fileInput"
          />

          <div
            v-if="imagePreview"
            class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <img
              :src="imagePreview"
              alt="Preview gambar"
              class="h-20 w-20 rounded-xl object-cover"
            />
            <div class="flex flex-col gap-1">
              <p class="text-xs font-medium text-slate-600">Gambar terpilih</p>
              <button
                type="button"
                class="inline-flex w-fit rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 cursor-pointer"
                @click="clearImage"
              >
                Hapus Gambar
              </button>
            </div>
          </div>
        </div>

        <!-- Tombol Aksi Bawah -->
        <div class="flex justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            class="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
            @click="$emit('update:modelValue', false)"
          >
            Batal
          </button>

          <button
            type="submit"
            class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 cursor-pointer shadow-sm"
          >
            Simpan Perubahan
          </button>
        </div>
      </Form>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "@prisma/client"
import { Form, Field, ErrorMessage } from "vee-validate"
import { updateProductSchema } from "~~/lib/formSchema"

const props = defineProps<{
  modelValue: boolean
  product: Product
  imagePreview: string | null
}>()

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void
  (e: "submit", values: any): void
  (e: "submit-invalid", errors: any): void
  (e: "edit", product: Product): void
  (e: "image-change", event: Event): void
  (e: "clear-image"): void
}>()

// State untuk Warna Produk
const currentColorInput = ref("")
const productColors = ref<string[]>([...(props.product.colors || [])])

const addColor = () => {
  const trimmed = currentColorInput.value.trim()
  if (trimmed && !productColors.value.includes(trimmed)) {
    productColors.value.push(trimmed)
  }
  currentColorInput.value = ""
}

const removeColor = (index: number) => {
  productColors.value.splice(index, 1)
}

// Watch untuk memperbarui warna saat produk lain dipilih untuk diedit
watch(
  () => props.product,
  (newProduct) => {
    if (newProduct?.colors) {
      productColors.value = [...newProduct.colors]
    } else {
      productColors.value = []
    }
  },
  { deep: true },
)

const initialValues = computed(() => ({
  title: props.product.title,
  description: props.product.description ?? "",
  price: props.product.price,
  deadline: props.product.deadline
    ? new Date(props.product.deadline).toISOString().slice(0, 10)
    : "",
  paymentMode: props.product.paymentMode,
  dpPercent: props.product.dpPercent,
  bankName: props.product.bankName,
  bankAccount: props.product.bankAccount,
  bankOwner: props.product.bankOwner,
  status: props.product.status,
}))

const submit = (values: any) => {
  // Sertakan array colors ke dalam data yang dikirim ke parent
  const finalValues = {
    ...values,
    colors: productColors.value,
  }
  emit("submit", finalValues)
}

const submitInvalid = (errors: any) => {
  emit("submit-invalid", errors)
}

const fileInput = ref<HTMLInputElement | null>(null)

const imageChange = (event: Event) => {
  emit("image-change", event)
}

const clearImage = () => {
  emit("clear-image")
  if (fileInput.value) {
    fileInput.value.value = ""
  }
}
</script>
