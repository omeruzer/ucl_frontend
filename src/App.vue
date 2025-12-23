<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <router-link to="/" class="flex items-center space-x-3">
            <div>
              <h1 class="text-xl font-bold text-gray-900">Şampiyonlar Ligi</h1>
              <p class="text-xs text-gray-500">Turnuva Simülasyonu</p>
            </div>
          </router-link>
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
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>