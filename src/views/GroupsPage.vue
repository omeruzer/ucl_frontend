<template>
  <div class="space-y-6">
    <div class="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">Gruplar</h2>
          <p class="text-sm text-gray-600 mt-1">Grup puan durumları</p>
        </div>
        <button
          v-if="groups.length > 0"
          @click="refreshGroups"
          :disabled="loading"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50"
        >
          Yenile
        </button>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
      </div>

      <!-- NO GROUPS - SHOW POTS AND DRAW BUTTON -->
      <div v-else-if="groups.length === 0" class="space-y-8">
        <div class="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Kura Çekilmedi</h3>
          <p class="text-gray-600 mb-8">Grupları oluşturmak için kura çekimi yapın</p>
        </div>

        <!-- POTS -->
        <div v-if="pots.length > 0" class="space-y-6">
          <h3 class="text-lg font-semibold text-gray-900">Kura Torbaları</h3>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div
              v-for="pot in pots"
              :key="pot.pot"
              class="bg-white rounded-lg border border-gray-200 overflow-hidden"
            >
              <div class="bg-gray-50 px-4 py-3 border-b border-gray-200">
                <h4 class="font-semibold text-gray-900">Torba {{ pot.pot }}</h4>
              </div>
              <div class="p-4">
                <div class="space-y-2">
                  <div
                    v-for="team in pot.teams"
                    :key="team.id"
                    class="flex items-center justify-between py-2 px-3 bg-gray-50 rounded"
                  >
                    <span class="text-sm font-medium text-gray-900">{{ team.name }}</span>
                    <span class="text-xs text-gray-600">{{ team.power }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- DRAW BUTTON -->
          <div class="flex justify-center pt-6">
            <button
              @click="drawGroups"
              :disabled="drawingGroups"
              class="px-8 py-3 text-base font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ drawingGroups ? 'Kura Çekiliyor...' : 'Kuraları Çek' }}
            </button>
          </div>
        </div>
      </div>

      <!-- GROUPS EXIST -->
      <div v-else class="space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="group in groups"
            :key="group.group_id"
            class="bg-white rounded-lg border border-gray-200 overflow-hidden"
          >
            <div class="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h3 class="font-semibold text-gray-900">{{ group.group_name }}</h3>
            </div>

            <div class="p-4">
              <table class="w-full text-xs">
                <thead>
                  <tr class="text-gray-600 border-b border-gray-100">
                    <th class="text-left pb-2 font-medium">Takım</th>
                    <th class="text-center pb-2 px-1 font-medium">O</th>
                    <th class="text-center pb-2 px-1 font-medium">G</th>
                    <th class="text-center pb-2 px-1 font-medium">B</th>
                    <th class="text-center pb-2 px-1 font-medium">M</th>
                    <th class="text-center pb-2 px-1 font-medium">P</th>
                    <th class="text-center pb-2 px-1 font-medium">A</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(standing, idx) in group.standings"
                    :key="standing.team.id"
                    class="border-b border-gray-50"
                    :class="{
                      'bg-green-50': idx < 2,
                      'bg-yellow-50': idx === 2,
                    }"
                  >
                    <td class="py-2 pr-2">
                      <div class="flex items-center space-x-2">
                        <span class="text-xs font-medium text-gray-500">{{ idx + 1 }}</span>
                        <span class="font-medium text-gray-900 text-xs truncate">
                          {{ standing.team.name }}
                        </span>
                      </div>
                    </td>
                    <td class="text-center py-2 px-1 text-gray-700">
                      {{ standing.win + standing.draw + standing.loss }}
                    </td>
                    <td class="text-center py-2 px-1 text-green-600 font-semibold">
                      {{ standing.win }}
                    </td>
                    <td class="text-center py-2 px-1 text-gray-600">
                      {{ standing.draw }}
                    </td>
                    <td class="text-center py-2 px-1 text-red-600">
                      {{ standing.loss }}
                    </td>
                    <td class="text-center py-2 px-1 font-semibold text-gray-900">
                      {{ standing.points }}
                    </td>
                    <td class="text-center py-2 px-1 text-gray-600">
                      {{ standing.avarage > 0 ? '+' : '' }}{{ standing.avarage }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Legend -->
        <div class="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div class="flex items-center justify-between text-xs">
            <div class="flex items-center space-x-4">
              <div class="flex items-center space-x-2">
                <span class="w-3 h-3 bg-green-400 rounded"></span>
                <span class="text-gray-600">İlk 2: Son 16</span>
              </div>
              <div class="flex items-center space-x-2">
                <span class="w-3 h-3 bg-yellow-400 rounded"></span>
                <span class="text-gray-600">3.: Play-off</span>
              </div>
            </div>
            <div class="text-gray-600">
              <span class="font-medium">O:</span> Oynanan · 
              <span class="font-medium">G:</span> Galibiyet · 
              <span class="font-medium">B:</span> Beraberlik · 
              <span class="font-medium">M:</span> Mağlubiyet · 
              <span class="font-medium">P:</span> Puan · 
              <span class="font-medium">A:</span> Averaj
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { leagueApi, teamApi } from '@/services/service';

export default {
  name: 'GroupsPage',
  data() {
    return {
      groups: [],
      pots: [],
      leagueId: null,
      loading: false,
      drawingGroups: false,
    };
  },
  mounted() {
    this.initialize();
  },
  methods: {
    async initialize() {
      this.loading = true;
      try {
        const leagueResponse = await leagueApi.detail();
        this.leagueId = leagueResponse.data.data?.id || leagueResponse.data.id;

        await this.fetchGroups();

        if (this.groups.length === 0) {
          await this.fetchPots();
        }
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    async fetchGroups() {
      try {
        const groupsResponse = await leagueApi.getGroups(this.leagueId);
        this.groups = groupsResponse.data.data?.groups || groupsResponse.data.groups || [];
      } catch (err) {
        this.groups = [];
      }
    },

    async fetchPots() {
      try {
        const response = await teamApi.pot();
        this.pots = response.data.data?.pots || response.data.pots || [];
      } catch (err) {
        this.pots = [];
      }
    },

    async drawGroups() {
      this.drawingGroups = true;
      try {
        await leagueApi.drawGroupsAndFixture({ league_id: this.leagueId });
        await this.fetchGroups();
      } catch (err) {
        console.error(err);
      } finally {
        this.drawingGroups = false;
      }
    },

    refreshGroups() {
      this.initialize();
    },
  },
};
</script>