<template>
  <Transition name="fade">
    <div
      v-if="modelValue"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div class="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <!-- Icon -->
        <div
          class="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
          :class="danger ? 'bg-rose-100' : 'bg-blue-100'"
        >
          <svg
            class="h-8 w-8"
            :class="danger ? 'text-rose-600' : 'text-blue-600'"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v4m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.67 18h16.66a1 1 0 00.88-1.14l-7.5-13a1 1 0 00-1.74 0z"
            />
          </svg>
        </div>

        <!-- Content -->
        <div class="mt-5 text-center">
          <h2 class="text-xl font-bold text-slate-900">
            {{ title }}
          </h2>

          <p class="mt-2 text-sm text-slate-500">
            {{ description }}
          </p>
        </div>

        <!-- Actions -->
        <div class="mt-6 flex gap-3">
          <button
            class="flex-1 rounded-2xl border border-slate-300 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-50 cursor-pointer"
            @click="$emit('update:modelValue', false)"
          >
            Batal
          </button>

          <button
            class="flex-1 rounded-2xl px-4 py-3 font-semibold text-white transition cursor-pointer"
            :class="
              danger
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-blue-600 hover:bg-blue-700'
            "
            @click="confirmAction"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },

  title: {
    type: String,
    default: "Konfirmasi Aksi",
  },

  description: {
    type: String,
    default: "Apakah Anda yakin ingin melanjutkan?",
  },

  confirmText: {
    type: String,
    default: "Konfirmasi",
  },

  danger: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void
  (e: "confirm"): void
}>()

const confirmAction = () => {
  emit("confirm")
  emit("update:modelValue", false)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
