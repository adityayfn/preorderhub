<template>
  <!-- Footer -->
  <footer
    class="bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 text-white py-16"
  >
    <div class="max-w-6xl mx-auto px-5 mb-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- About -->
        <div>
          <h3 class="font-bold text-xl mb-4 text-blue-400">Pre-orderHub</h3>
          <p class="text-gray-400 text-sm leading-relaxed">
            Platform terpercaya untuk mengelola pre-order dengan mudah, efisien,
            dan profesional.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-bold text-lg mb-4 text-white">Menu Utama</h3>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>
              <a href="#" class="hover:text-blue-400 transition">Beranda</a>
            </li>
            <li>
              <a href="#" class="hover:text-blue-400 transition">Produk</a>
            </li>
            <li>
              <a href="#" class="hover:text-blue-400 transition"
                >Tentang Kami</a
              >
            </li>
          </ul>
        </div>

        <!-- Social Media -->
        <div>
          <h3 class="font-bold text-lg mb-4 text-white">Ikuti Kami</h3>
          <div class="flex gap-3 mb-4">
            <a
              href="https://www.instagram.com/preorderhub.id/"
              class="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition"
              title="Instagram"
            >
              <Icon name="mdi:instagram" size="20" />
            </a>
            <a
              href="https://wa.me/6289675601599"
              class="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-500 transition"
              title="WhatsApp"
            >
              <Icon name="mdi:whatsapp" size="20" />
            </a>
          </div>
          <p class="text-gray-500 text-xs">
            Hubungi kami melalui media sosial untuk respon lebih cepat.
          </p>
        </div>
      </div>
    </div>

    <!-- Divider -->
    <div class="border-t border-gray-700 pt-8 px-5">
      <div class="max-w-6xl mx-auto">
        <div
          class="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-4"
        >
          <p>&copy; 2026 Pre-orderHub.</p>
        </div>
      </div>
    </div>
  </footer>
</template>
