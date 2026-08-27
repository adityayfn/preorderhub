<template>
  <!-- Contact Section -->
  <div
    class="py-16 px-5 bg-gradient-to-r from-gray-50 to-gray-100"
    id="contact"
  >
    <div class="max-w-6xl mx-auto">
      <div class="title mb-12 text-center">
        <h1 class="text-3xl font-bold text-gray-800">Kontak Kami</h1>
        <p class="text-gray-600 mt-2">
          Ada pertanyaan? Hubungi kami dan tim kami akan senang membantu Anda
        </p>
      </div>

      <div
        class="flex flex-col md:flex-row flex-wrap gap-8 mb-12 justify-center items-center"
      >
        <div
          v-for="(item, index) in contactMethods"
          :key="item.id"
          class="bg-white p-6 rounded-lg shadow-md border-t-4 text-center hover:shadow-lg transition-shadow flex-1 min-w-[300px] max-w-sm"
          :class="contactStyles[index]?.border"
        >
          <div
            :class="[
              'inline-flex items-center justify-center w-14 h-14 rounded-full mb-4',
              contactStyles[index]?.bg,
              contactStyles[index]?.text,
            ]"
          >
            <Icon :name="item.icon" size="28" />
          </div>
          <h3 class="font-bold text-lg mb-2 text-gray-800">{{ item.title }}</h3>
          <p class="text-gray-600">{{ item.contact }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
type ContactMethod = {
  id: number
  title: string
  icon: string
  contact: string
}

const contactMethods: ContactMethod[] = [
  {
    id: 1,
    title: "Whatsapp",
    icon: "mdi:whatsapp",
    contact: "+62 896-7560-1599",
  },
  {
    id: 2,
    title: "Instagram",
    icon: "mdi:instagram",
    contact: "@preorderhub.id",
  },
  {
    id: 3,
    title: "Email",
    icon: "mdi:email",
    contact: "adhitya.firstian@gmail.com",
  },
]

type ContactMethodStyle = {
  bg: string
  text: string
  border: string
}

const contactStyles: ContactMethodStyle[] = [
  {
    bg: "bg-blue-100",
    text: "text-blue-600",
    border: "border-blue-500",
  },
  {
    bg: "bg-indigo-100",
    text: "text-indigo-600",
    border: "border-indigo-500",
  },
  {
    bg: "bg-purple-100",
    text: "text-purple-600",
    border: "border-purple-500",
  },
]
</script>
