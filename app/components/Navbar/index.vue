<template lang="">
  <header class="fixed z-20 w-full bg-black/20 backdrop-blur-sm">
    <nav
      class="flex justify-between items-center h-16 px-6 md:px-12 mx-auto max-w-7xl"
    >
      <div class="title">
        <h1 class="text-xl md:text-2xl font-bold text-white tracking-wide">
          Pre-orderHub
        </h1>
      </div>

      <div class="navigation hidden md:flex gap-8">
        <a
          v-for="item in navItems"
          :key="item.label"
          :href="item.href"
          class="text-white hover:text-blue-400 transition font-medium"
        >
          {{ item.label }}
        </a>
      </div>

      <button
        @click="isOpen = !isOpen"
        class="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition cursor-pointer"
        aria-label="Toggle menu"
      >
        <Icon
          :name="
            isOpen ? 'material-symbols:close' : 'material-symbols:menu-open'
          "
          style="color: white"
          size="28"
        />
      </button>
    </nav>

    <div
      v-if="isOpen"
      class="md:hidden bg-gray-900/95 border-b border-gray-800 px-6 py-4 space-y-3 absolute w-full left-0 transition-all"
    >
      <a
        v-for="item in navItems"
        :key="item.label"
        :href="item.href"
        class="block text-white py-2 border-b border-gray-800/50 hover:text-blue-400 transition"
      >
        {{ item.label }}
      </a>
    </div>
  </header>
</template>
<script setup lang="ts">
import { ref } from "vue"

type NavItem = {
  label: string
  href: string
}

const navItems: NavItem[] = [
  { label: "Produk", href: "#products" },
  { label: "Kenapa Kami", href: "#why-us" },
  { label: "Kontak", href: "#contact" },
]

const isOpen = ref(false)
</script>
