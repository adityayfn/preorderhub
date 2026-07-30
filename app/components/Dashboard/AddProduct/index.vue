<template lang="">
  <div
    class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 xl:w-[70%]"
  >
    <h2 class="text-lg font-semibold text-slate-900">Unggah Produk Baru</h2>
    <p class="mt-2 text-sm text-slate-500">
      Tambahkan produk baru sesuai schema Prisma.
    </p>

    <Form
      @submit="onSubmit"
      @invalid-submit="submitInvalid"
      :validation-schema="createProductSchema"
      v-slot="{ values }"
      class="mt-6 space-y-4"
    >
      <div class="flex flex-col gap-4 lg:flex-row">
        <div class="space-y-2 flex-1">
          <label for="title" class="block text-sm font-medium text-slate-700"
            >Judul Produk</label
          >
          <Field
            id="title"
            name="title"
            type="text"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Contoh: Kustom Kaos Premium"
          />
          <ErrorMessage
            name="title"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>

        <div class="space-y-2 flex-1">
          <label
            for="paymentMode"
            class="block text-sm font-medium text-slate-700"
            >Metode Pembayaran</label
          >
          <Field
            as="select"
            id="paymentMode"
            name="paymentMode"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="FULL_PAYMENT">Full Payment</option>
            <option value="DOWN_PAYMENT">Down Payment (DP)</option>
          </Field>
          <ErrorMessage
            name="paymentMode"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>
      </div>

      <!-- 🎨 FITUR WARNA PRODUK (TAG INPUT) -->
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
              class="text-blue-500 hover:text-blue-900 font-bold"
            >
              &times;
            </button>
          </span>

          <!-- Input untuk Ketik Warna lalu Enter -->
          <input
            type="search"
            enterkeyhint="done"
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

      <div class="flex flex-col gap-4 lg:flex-row">
        <div class="space-y-2 flex-1">
          <label for="price" class="block text-sm font-medium text-slate-700"
            >Harga</label
          >
          <Field
            id="price"
            name="price"
            type="number"
            min="0"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="0"
          />
          <ErrorMessage
            name="price"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>

        <div class="space-y-2 flex-1">
          <label for="deadline" class="block text-sm font-medium text-slate-700"
            >Deadline</label
          >
          <Field
            id="deadline"
            name="deadline"
            type="date"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <ErrorMessage
            name="deadline"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>
      </div>

      <div class="flex flex-col gap-4 lg:flex-row">
        <div class="space-y-2 flex-1">
          <label for="bankName" class="block text-sm font-medium text-slate-700"
            >Nama Bank</label
          >
          <Field
            id="bankName"
            name="bankName"
            type="text"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Contoh: BCA"
          />
          <ErrorMessage
            name="bankName"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>

        <div class="space-y-2 flex-1">
          <label
            for="bankAccount"
            class="block text-sm font-medium text-slate-700"
            >No. Rekening</label
          >
          <Field
            id="bankAccount"
            name="bankAccount"
            type="text"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="1234567890"
          />
          <ErrorMessage
            name="bankAccount"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>
      </div>

      <div class="flex flex-col gap-4 lg:flex-row">
        <div class="space-y-2 flex-1">
          <label
            for="bankOwner"
            class="block text-sm font-medium text-slate-700"
            >Pemilik Rekening</label
          >
          <Field
            id="bankOwner"
            name="bankOwner"
            type="text"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="Nama pemilik rekening"
          />
          <ErrorMessage
            name="bankOwner"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>

        <!-- 💡 FIELD DP HANYA MUNCUL JIKA paymentMode bernilai DOWN_PAYMENT -->
        <div
          v-if="values.paymentMode === 'DOWN_PAYMENT'"
          class="space-y-2 flex-1"
        >
          <label
            for="dpPercent"
            class="block text-sm font-medium text-slate-700"
            >DP %
          </label>
          <Field
            id="dpPercent"
            name="dpPercent"
            type="number"
            min="0"
            max="100"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="50"
          />
          <ErrorMessage
            name="dpPercent"
            as="span"
            class="block text-sm text-rose-500"
          />
        </div>
      </div>

      <div class="space-y-2">
        <label
          for="description"
          class="block text-sm font-medium text-slate-700"
          >Deskripsi</label
        >
        <Field
          as="textarea"
          id="description"
          name="description"
          rows="4"
          class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          placeholder="Jelaskan produk Anda secara singkat"
        />
        <ErrorMessage
          name="description"
          as="span"
          class="block text-sm text-rose-500"
        />
      </div>

      <div class="flex flex-col gap-4 lg:flex-row">
        <div class="space-y-2 flex-1">
          <label for="slug" class="block text-sm font-medium text-slate-700"
            >Slug Produk (opsional)</label
          >
          <Field
            id="slug"
            name="slug"
            type="text"
            class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            placeholder="biarkan kosong untuk auto-generate"
          />
        </div>

        <div class="flex flex-col gap-4 lg:flex-row">
          <div class="space-y-2 flex-1">
            <label for="status" class="block text-sm font-medium text-slate-700"
              >Status Produk</label
            >
            <Field
              as="select"
              id="status"
              name="status"
              class="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="CLOSED">CLOSED</option>
            </Field>
          </div>
        </div>
      </div>
      <div class="space-y-2 flex-1">
        <label for="image" class="block text-sm font-medium text-slate-700"
          >Gambar Produk
        </label>

        <label
          v-if="imagePreview == null"
          for="product-image"
          class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-blue-500 hover:bg-blue-50"
        >
          <svg
            class="mb-3 h-10 w-10 text-slate-400"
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

          <p class="mt-1 text-xs text-slate-500">PNG, JPG, WEBP hingga 5MB</p>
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
          class="mt-4 flex flex-col justify-center items-center gap-2"
        >
          <img :src="imagePreview" alt="Preview gambar" class="w-48" />

          <button
            type="button"
            class="p-2 bg-red-600 rounded-lg text-white font-bold cursor-pointer hover:bg-red-700 transition"
            @click="clearImage"
          >
            Hapus
          </button>
        </div>
      </div>
      <div class="space-y-2 flex-1">
        <label for="title" class="block text-sm font-medium text-slate-700"
          >&nbsp;</label
        >
        <button
          type="submit"
          :disabled="isCreatingProduct"
          class="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400"
        >
          {{ isCreatingProduct ? "Mengunggah..." : "Unggah Produk" }}
        </button>
      </div>
    </Form>
  </div>
</template>

<script setup lang="ts">
import { ErrorMessage, Field, Form, type SubmissionContext } from "vee-validate"
import { createProductSchema } from "~~/lib/formSchema"

const emit = defineEmits<{
  (e: "handle-product-upload", values: any, actions: SubmissionContext): void
  (e: "submit-invalid", errors: any): void
  (e: "image-change", event: Event): void
  (e: "clear-image"): void
}>()

const props = defineProps<{
  isCreatingProduct: boolean
  imagePreview: string | null
  imageFile: File | null
}>()

const fileInput = ref<HTMLInputElement | null>(null)

// 🎨 State untuk Warna Produk
const currentColorInput = ref("")
const productColors = ref<string[]>([])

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

const onSubmit = (values: any, actions: SubmissionContext) => {
  const finalValues = {
    ...values,
    colors: productColors.value,
  }
  emit("handle-product-upload", finalValues, actions)
}

const submitInvalid = (errors: any) => {
  emit("submit-invalid", errors)
}

const imageChange = (event: Event) => {
  emit("image-change", event)
}

const clearImage = () => {
  emit("clear-image")
  if (fileInput.value) {
    fileInput.value.value = ""
  }
}
//bug image preview
</script>
<style lang=""></style>
