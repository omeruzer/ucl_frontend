<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header
      class="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200"
    >
      <div class="max-w-7xl mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <router-link to="/" class="flex items-center space-x-3">
            <div>
              <h1 class="text-xl font-bold text-gray-900">Şampiyonlar Ligi</h1>
              <p class="text-xs text-gray-500">Turnuva Simülasyonu</p>
            </div>
          </router-link>

          <!-- Reset Button -->
          <button
            @click="resetLeague"
            :disabled="resetting"
            class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ resetting ? "Sıfırlanıyor..." : "Ligi Sıfırla" }}
          </button>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <nav class="border-t border-gray-100">
        <div class="max-w-7xl mx-auto px-6">
          <div class="flex space-x-8">
            <router-link
              to="/teams"
              class="py-4 text-sm font-medium transition-all duration-200 border-b-2"
              :class="
                $route.path.startsWith('/teams')
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
              "
            >
              Takımlar
            </router-link>
            <router-link
              to="/groups"
              class="py-4 text-sm font-medium transition-all duration-200 border-b-2"
              :class="
                $route.path === '/groups'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
              "
            >
              Gruplar
            </router-link>
            <router-link
              to="/fixtures"
              class="py-4 text-sm font-medium transition-all duration-200 border-b-2"
              :class="
                $route.path === '/fixtures'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
              "
            >
              Fikstürler
            </router-link>
            <router-link
              to="/predictions"
              class="py-4 text-sm font-medium transition-all duration-200 border-b-2"
              :class="
                $route.path === '/predictions'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
              "
            >
              Tahminler
            </router-link>
            <router-link
              to="/playoffs"
              class="py-4 text-sm font-medium transition-all duration-200 border-b-2"
              :class="
                $route.path === '/playoffs'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
              "
            >
              Playoff
            </router-link>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-6 py-8">
      <router-view />
    </main>

    <!-- Success Toast -->
    <div
      v-if="successMessage"
      class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl max-w-md z-50 animate-slide-up"
    >
      <p class="font-semibold">{{ successMessage }}</p>
    </div>

    <!-- Error Toast -->
    <div
      v-if="errorMessage"
      class="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-2xl max-w-md z-50 animate-slide-up"
    >
      <p class="font-semibold">{{ errorMessage }}</p>
    </div>

    <!-- Reset Confirmation Modal -->
    <div
      v-if="showResetModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showResetModal = false"
    >
      <div class="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4">
        <h3 class="text-xl font-bold text-gray-900 mb-4">Ligi Sıfırla</h3>
        <p class="text-gray-600 mb-6">
          Tüm veriler silinecek ve lig sıfırlanacak. Bu işlem geri alınamaz.
          Devam etmek istiyor musunuz?
        </p>
        <div class="flex justify-end space-x-4">
          <button
            @click="showResetModal = false"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
          >
            İptal
          </button>
          <button
            @click="confirmReset"
            class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-all"
          >
            Evet, Sıfırla
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { leagueApi } from "@/services/service";

export default {
  name: "App",
  data() {
    return {
      showResetModal: false,
      resetting: false,
      successMessage: "",
      errorMessage: "",
    };
  },
  methods: {
    resetLeague() {
      this.showResetModal = true;
    },

    async confirmReset() {
      this.showResetModal = false;
      this.resetting = true;
      this.errorMessage = "";
      this.successMessage = "";

      try {
        const response = await leagueApi.resetLeague();

        if (response.status === 200 || response.data.status === 200) {
          this.successMessage =
            "Lig başarıyla sıfırlandı. Ana sayfaya yönlendiriliyorsunuz...";

          // 1.5 saniye sonra ana sayfaya yönlendir ve sayfayı yenile
          setTimeout(() => {
            this.$router.push("/").then(() => {
              window.location.reload();
            });
          }, 1500);
        }
      } catch (err) {
        this.errorMessage = err.message || "Lig sıfırlanırken bir hata oluştu";
        console.error(err);

        // 3 saniye sonra hata mesajını kaldır
        setTimeout(() => {
          this.errorMessage = "";
        }, 3000);
      } finally {
        this.resetting = false;
      }
    },
  },
};
</script>

<style>
@keyframes slide-up {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slide-up 0.3s ease-out;
}
</style>
