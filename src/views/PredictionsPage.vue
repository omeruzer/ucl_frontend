<template>
    <div class="space-y-6">
      <div class="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Şampiyonluk Tahminleri</h2>
            <p class="text-sm text-gray-600 mt-1">
              {{ predictionData.weeks_played ? `${predictionData.weeks_played} hafta oynatıldı` : 'Tahmin analizi' }}
            </p>
          </div>
          <button
            @click="fetchPredictions"
            :disabled="loading"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50"
          >
            Yenile
          </button>
        </div>
  
        <div v-if="loading" class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
        </div>
  
        <!-- Not Ready -->
        <div v-else-if="predictionData.status !== 'active'" class="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ predictionData.message }}</h3>
          <p v-if="predictionData.weeks_played !== undefined" class="text-gray-600">
            {{ predictionData.weeks_played }} / 6 hafta tamamlandı
          </p>
        </div>
  
        <!-- Predictions Table -->
        <div v-else class="space-y-6">
          <!-- Info Card -->
          <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div class="flex items-center justify-between text-sm">
              <div class="flex items-center space-x-6">
                <div>
                  <span class="text-gray-600">Oynanan Hafta:</span>
                  <span class="font-semibold text-gray-900 ml-2">{{ predictionData.weeks_played }} / 6</span>
                </div>
                <div>
                  <span class="text-gray-600">Kalan Hafta:</span>
                  <span class="font-semibold text-gray-900 ml-2">{{ predictionData.weeks_remaining }}</span>
                </div>
              </div>
              <div class="text-xs text-gray-600">
                Son güncelleme: {{ new Date().toLocaleTimeString('tr-TR') }}
              </div>
            </div>
          </div>
  
          <!-- Predictions List -->
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Sıra
                  </th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Takım
                  </th>
                  <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Grup
                  </th>
                  <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Pozisyon
                  </th>
                  <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Puan
                  </th>
                  <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    O/G/B/M
                  </th>
                  <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Averaj
                  </th>
                  <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Güç
                  </th>
                  <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Şampiyonluk Olasılığı
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr
                  v-for="(prediction, index) in predictions"
                  :key="prediction.team_id"
                  class="hover:bg-gray-50 transition-colors"
                  :class="{
                    'bg-yellow-50': index === 0,
                    'bg-blue-50': index === 1,
                    'bg-green-50': index === 2,
                  }"
                >
                  <td class="px-4 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <span
                        class="text-sm font-bold"
                        :class="{
                          'text-yellow-600': index === 0,
                          'text-blue-600': index === 1,
                          'text-green-600': index === 2,
                          'text-gray-600': index > 2,
                        }"
                      >
                        {{ index + 1 }}
                      </span>
                    </div>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap">
                    <div class="text-sm font-semibold text-gray-900">{{ prediction.team_name }}</div>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap text-center">
                    <span class="text-sm text-gray-600">{{ prediction.group_name }}</span>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap text-center">
                    <span
                      class="px-2 py-1 text-xs font-semibold rounded-full"
                      :class="{
                        'bg-green-100 text-green-800': prediction.current_position <= 2,
                        'bg-yellow-100 text-yellow-800': prediction.current_position === 3,
                        'bg-red-100 text-red-800': prediction.current_position === 4,
                      }"
                    >
                      {{ prediction.current_position }}
                    </span>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap text-center">
                    <span class="text-sm font-bold text-gray-900">{{ prediction.points }}</span>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap text-center">
                    <span class="text-xs text-gray-600">
                      {{ prediction.played }}/{{ prediction.win }}/{{ prediction.draw }}/{{ prediction.loss }}
                    </span>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap text-center">
                    <span
                      class="text-sm font-semibold"
                      :class="prediction.avarage >= 0 ? 'text-green-600' : 'text-red-600'"
                    >
                      {{ prediction.avarage > 0 ? '+' : '' }}{{ prediction.avarage }}
                    </span>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap text-center">
                    <span class="text-sm text-gray-700">{{ prediction.power }}</span>
                  </td>
                  <td class="px-4 py-4 whitespace-nowrap">
                    <div class="flex items-center justify-center space-x-3">
                      <div class="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div
                          class="h-2 rounded-full transition-all duration-500"
                          :class="{
                            'bg-yellow-500': prediction.championship_probability >= 70,
                            'bg-blue-500': prediction.championship_probability >= 40 && prediction.championship_probability < 70,
                            'bg-green-500': prediction.championship_probability >= 20 && prediction.championship_probability < 40,
                            'bg-gray-400': prediction.championship_probability < 20,
                          }"
                          :style="{ width: `${prediction.championship_probability}%` }"
                        ></div>
                      </div>
                      <span
                        class="text-sm font-bold min-w-[45px] text-right"
                        :class="{
                          'text-yellow-600': prediction.championship_probability >= 70,
                          'text-blue-600': prediction.championship_probability >= 40 && prediction.championship_probability < 70,
                          'text-green-600': prediction.championship_probability >= 20 && prediction.championship_probability < 40,
                          'text-gray-600': prediction.championship_probability < 20,
                        }"
                      >
                        %{{ prediction.championship_probability }}
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
  
          <!-- Legend -->
          <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div class="flex items-center justify-between text-xs">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-2">
                  <span class="w-3 h-3 bg-green-400 rounded"></span>
                  <span class="text-gray-600">İlk 2: Son 16'ya direkt</span>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="w-3 h-3 bg-yellow-400 rounded"></span>
                  <span class="text-gray-600">3.: Play-off</span>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="w-3 h-3 bg-red-400 rounded"></span>
                  <span class="text-gray-600">4.: Elendi</span>
                </div>
              </div>
              <div class="text-gray-600">
                <span class="font-medium">O/G/B/M:</span> Oynanan/Galibiyet/Beraberlik/Mağlubiyet
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { predictionApi } from '@/services/service';
  
  export default {
    name: 'PredictionsPage',
    data() {
      return {
        predictions: [],
        predictionData: {},
        loading: false,
      };
    },
    mounted() {
      this.fetchPredictions();
    },
    methods: {
      async fetchPredictions() {
        this.loading = true;
        try {
          const response = await predictionApi.getPredictions();
          const data = response.data.data || response.data;
  
          this.predictionData = data;
          this.predictions = data.predictions || [];
        } catch (err) {
          console.error(err);
        } finally {
          this.loading = false;
        }
      },
    },
  };
  </script>