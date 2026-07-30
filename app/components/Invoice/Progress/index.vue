<template>
  <div
    class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
  >
    <!-- Header -->
    <div class="mb-8 flex items-center gap-3">
      <div
        class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600"
      >
        <Icon name="heroicons:truck" class="h-5 w-5" />
      </div>
      <div>
        <p
          class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
        >
          Progress Pesanan
        </p>
        <h3 class="text-lg font-bold text-slate-900">Tracking Order</h3>
      </div>
    </div>

    <!-- Stepper Container -->
    <div class="flex items-center w-full">
      <template v-for="(step, index) in steps" :key="step.key">
        <!-- Step Item -->
        <div class="relative flex flex-col items-center shrink-0">
          <!-- Circle -->
          <div
            class="z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full text-sm font-bold transition-all duration-300"
            :class="[
              index < currentStep
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200'
                : '',
              index === currentStep
                ? 'bg-blue-600 text-white ring-4 ring-blue-100 shadow-md shadow-blue-200'
                : '',
              index > currentStep
                ? 'border-2 border-slate-200 bg-slate-50 text-slate-400'
                : '',
            ]"
          >
            <!-- Icon untuk step selesai -->
            <Icon
              v-if="index < currentStep"
              name="heroicons:check-16-solid"
              class="h-5 w-5 sm:h-6 sm:w-6"
            />
            <!-- Angka untuk step saat ini / mendatang -->
            <span v-else>
              {{ index + 1 }}
            </span>
          </div>

          <!-- Text/Label (Absolute pos supaya tidak merusak flex garis) -->
          <div class="absolute top-14 sm:top-16 w-24 sm:w-32 text-center">
            <span
              class="text-xs sm:text-sm font-semibold leading-tight"
              :class="
                index <= currentStep ? 'text-slate-800' : 'text-slate-400'
              "
            >
              {{ step.label }}
            </span>
          </div>
        </div>

        <!-- Connecting Line -->
        <div
          v-if="index !== steps.length - 1"
          class="h-[3px] flex-1 rounded-full transition-all duration-500 mx-2 sm:mx-4"
          :class="index < currentStep ? 'bg-emerald-500' : 'bg-slate-200'"
        />
      </template>
    </div>

    <!-- Spacer untuk kompensasi text absolute -->
    <div class="h-10 sm:h-12 w-full"></div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  steps: {
    key: string
    label: string
  }[]
  currentStep: number
}>()
</script>
