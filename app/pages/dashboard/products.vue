<template>
  <div class="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold text-slate-900">
        {{ isCreating ? "Tambah Produk Baru" : "Produk Saya" }}
      </h2>

      <!-- Tombol Toggle -->
      <button
        @click="toggleCreating"
        class="rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100 cursor-pointer transition"
      >
        {{ isCreating ? "Batal" : "+ Tambah Produk" }}
      </button>
    </div>

    <!-- Tampilan Tambah Produk -->
    <div v-if="isCreating" class="mt-6">
      <DashboardAddProduct
        :is-creating-product="isCreatingProduct"
        @handle-product-upload="handleProductUpload"
        :imageFile="imageFile"
        :imagePreview="imagePreview"
        @image-change="handleImageChange"
        @clear-image="handleImageClear"
      />
    </div>

    <!-- Tampilan List Produk -->
    <div v-else class="mt-6">
      <div
        v-if="props.user?.products?.length"
        class="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div
          v-for="product in sortedProducts"
          :key="product.id"
          class="rounded-2xl border border-slate-200 p-4 transition hover:shadow-md"
        >
          <DashboardProductCard :product="product" @edit="openEditModal" />
        </div>
      </div>
      <div
        v-else
        class="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500"
      >
        Belum ada produk yang diunggah.
      </div>
    </div>

    <DashboardProductEditModal
      v-if="selectedProduct"
      v-model="isEditModalOpen"
      :product="selectedProduct"
      @submit="handleUpdateProduct"
      @submit-invalid="handleUpdateProductInvalid"
      @image-change="handleImageChange"
      @clear-image="handleImageClear"
      :imagePreview="imagePreview"
    />
  </div>
</template>

<script setup lang="ts">
import type { Prisma, Product } from "@prisma/client"
import type { SubmissionContext } from "vee-validate"

type UserWithProducts = Prisma.UserGetPayload<{
  include: {
    products: true
  }
}>

const props = defineProps<{ user: UserWithProducts }>()
const emit = defineEmits(["refresh"])
const { showAlert, clearAlert } = useAlert()

const isCreating = ref(false)
const isUploading = ref(false)
const isEditModalOpen = ref(false)

const selectedProduct = ref<Product | null>(null)

const imageFile = ref<File | null>(null)
const imagePreview = ref<string | null>(null)
const isUpdatingProduct = ref(false)
const isCreatingProduct = ref(false)

const sortedProducts = computed(() => {
  return [...(props.user?.products ?? [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
})

const toggleCreating = () => {
  isCreating.value = !isCreating.value
  if (isCreating.value) {
    // Bersihkan state gambar saat membuka form Tambah Produk
    imagePreview.value = null
    imageFile.value = null
  }
}

const handleImageChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) {
    imagePreview.value = null
    imageFile.value = null
    return
  }

  imagePreview.value = URL.createObjectURL(file)
  imageFile.value = file
}

const handleImageClear = () => {
  imagePreview.value = null
  imageFile.value = null
}

const handleUpdateProduct = async (values: any) => {
  if (!selectedProduct.value || !props.user) return

  isUpdatingProduct.value = true
  clearAlert()

  try {
    let imageUrl: string | null = selectedProduct.value.image ?? null

    if (imageFile.value) {
      const uploadResult = await uploadImage(imageFile.value)
      imageUrl = uploadResult.secure_url
    } else if (imagePreview.value === null) {
      imageUrl = null
    }

    const res = await $fetch<{
      success: boolean
      data: Product
    }>(`/api/dashboard/product/${selectedProduct.value.id}`, {
      method: "PUT",
      body: {
        title: values.title,
        description: values.description,
        price: values.price,
        image: imageUrl,
        paymentMode: values.paymentMode,
        dpPercent: values.dpPercent,
        deadline: values.deadline,
        bankName: values.bankName,
        bankAccount: values.bankAccount,
        bankOwner: values.bankOwner,
        status: values.status,
        colors: values.colors, // ⬅️ Pastikan colors ikut dikirim saat update
      },
    })

    if (res.success) {
      const index = props.user.products.findIndex(
        (product) => product.id === res.data.id,
      )
      if (index !== -1) {
        props.user.products[index] = res.data
      }

      selectedProduct.value = res.data
      imagePreview.value = res.data.image ?? null
      imageFile.value = null
      isEditModalOpen.value = false

      showAlert(
        "success",
        "Produk diperbarui",
        "Perubahan produk berhasil disimpan.",
      )
    }
  } catch (error) {
    console.error("Update product error:", error)
    showAlert(
      "error",
      "Gagal memperbarui produk",
      "Silakan coba lagi atau periksa data produk.",
    )
  } finally {
    isUpdatingProduct.value = false
  }
}

const handleUpdateProductInvalid = (errors: any) => {
  console.warn("Edit product validation failed:", errors)
  showAlert(
    "error",
    "Periksa kembali form",
    "Beberapa field masih kosong atau tidak valid.",
  )
}

const handleProductUpload = async (values: any, actions: SubmissionContext) => {
  if (!props.user) return
  isCreatingProduct.value = true
  clearAlert()

  try {
    let imageUrl: string | null = null

    if (imageFile.value) {
      const uploadResult = await uploadImage(imageFile.value)
      imageUrl = uploadResult.secure_url
    }

    const res = await $fetch<{
      success: boolean
      data: Product
    }>("/api/dashboard/products", {
      method: "POST",
      body: {
        userId: props.user.id, // ⬅️ Gunakan props.user.id langsung
        title: values.title,
        slug: values.slug,
        description: values.description,
        price: values.price,
        image: imageUrl,
        paymentMode: values.paymentMode,
        dpPercent: values.dpPercent,
        deadline: values.deadline,
        bankName: values.bankName,
        bankAccount: values.bankAccount,
        bankOwner: values.bankOwner,
        status: values.status,
        colors: Array.isArray(values.colors) ? values.colors : [],
      },
    })

    if (res.success) {
      props.user.products.unshift(res.data)
      showAlert(
        "success",
        "Produk ditambahkan",
        "Produk baru berhasil diunggah.",
      )
      actions.resetForm()
      imagePreview.value = null
      imageFile.value = null
      isCreating.value = false // Otomatis menutup form tambah dan kembali ke list
    }
  } catch (error) {
    console.error(error)
    showAlert(
      "error",
      "Gagal mengunggah produk",
      "Periksa kembali data produk.",
    )
  } finally {
    isCreatingProduct.value = false
  }
}

const openEditModal = (product: Product) => {
  selectedProduct.value = product
  imagePreview.value = product.image ?? null
  imageFile.value = null
  isEditModalOpen.value = true
}
</script>
