<template>
    <div class="bg-white rounded-lg shadow-sm p-12 text-center border border-gray-200">
      <h2 class="text-3xl font-bold text-gray-900 mb-4">
        Şampiyonlar Ligi Simülasyonu
      </h2>
      <p class="text-gray-600 mb-12 max-w-2xl mx-auto">
        32 takımla Şampiyonlar Ligi turnuvasını simüle edin. Kura çekimi yapın, grup maçlarını oynayın ve şampiyonu belirleyin.
      </p>
  
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        <router-link
          to="/teams"
          class="bg-white p-8 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Takımlar</h3>
          <p class="text-sm text-gray-600">32 katılımcı takım</p>
        </router-link>
  
        <router-link
          to="/groups"
          class="bg-white p-8 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Gruplar</h3>
          <p class="text-sm text-gray-600">Puan durumları</p>
        </router-link>
  
        <router-link
          to="/fixtures"
          class="bg-white p-8 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Fikstürler</h3>
          <p class="text-sm text-gray-600">Haftalık maçlar</p>
        </router-link>
  
        <router-link
          to="/playoffs"
          class="bg-white p-8 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Playoff</h3>
          <p class="text-sm text-gray-600">Eleme turları</p>
        </router-link>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'HomePage',
  };
  </script>