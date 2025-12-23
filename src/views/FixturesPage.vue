<template>
  <div class="space-y-6">
    <div class="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">
            Grup Maçları Fikstürü
          </h2>
          <p class="text-sm text-gray-600 mt-1">Haftalık maç sonuçları</p>
        </div>
        <button
          @click="fetchFixtures"
          :disabled="loading"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50"
        >
          Yenile
        </button>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-12">
        <div
          class="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"
        ></div>
      </div>

      <div v-else-if="groups.length > 0" class="space-y-6">
        <!-- Selectors -->
        <div class="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div class="mb-6">
            <!-- Group Selector -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Grup Seçin</label
              >
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="group in groups"
                  :key="group.group_id"
                  @click="selectedGroup = group.group_id"
                  :class="
                    selectedGroup === group.group_id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                  "
                  class="px-4 py-2 text-sm font-medium border rounded-lg transition-all"
                >
                  {{ group.group_name }}
                </button>
              </div>
            </div>

            <!-- Week Selector -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Hafta Seçin</label
              >
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="w in 6"
                  :key="w"
                  @click="selectedWeek = w"
                  :class="
                    selectedWeek === w
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                  "
                  class="px-4 py-2 text-sm font-medium border rounded-lg transition-all"
                >
                  Hafta {{ w }}
                </button>
              </div>
            </div>
          </div>

          <!-- Play Week Button -->
          <div class="pt-6 border-t border-gray-200">
            <button
              @click="playWeek"
              :disabled="loading || !canPlayWeek"
              class="w-full px-6 py-3 text-base font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{
                canPlayWeek
                  ? `Hafta ${nextPlayableWeek} Maçlarını Oyna`
                  : "Tüm Haftalar Oynatıldı"
              }}
            </button>
          </div>
        </div>

        <!-- Selected Week Fixtures -->
        <div
          v-if="selectedGroup && selectedWeek"
          class="bg-white rounded-lg border border-gray-200 overflow-hidden"
        >
          <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h3 class="font-semibold text-gray-900">
              {{ getGroupName(selectedGroup) }} - Hafta {{ selectedWeek }}
            </h3>
          </div>

          <div
            v-if="loadingWeekFixtures"
            class="flex justify-center items-center py-12"
          >
            <div
              class="animate-spin rounded-full h-10 w-10 border-4 border-gray-200 border-t-blue-600"
            ></div>
          </div>

          <div v-else-if="weekFixtures.length > 0" class="p-6">
            <div class="space-y-4">
              <div
                v-for="match in weekFixtures"
                :key="match.fixture_id"
                class="bg-gray-50 p-6 rounded-lg border border-gray-200"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1 text-right pr-6">
                    <p class="font-semibold text-gray-900">
                      {{ match.home.name }}
                    </p>
                    <p class="text-xs text-gray-500 mt-1">Ev Sahibi</p>
                  </div>

                  <div class="text-center px-6">
                    <div
                      v-if="match.played"
                      class="text-3xl font-bold text-gray-900"
                    >
                      {{ match.home.score }} - {{ match.away.score }}
                    </div>
                    <div v-else class="text-2xl text-gray-400 font-medium">
                      vs
                    </div>
                    <p class="text-xs text-gray-500 mt-2">
                      {{ formatDate(match.date) }}
                    </p>
                  </div>

                  <div class="flex-1 text-left pl-6">
                    <p class="font-semibold text-gray-900">
                      {{ match.away.name }}
                    </p>
                    <p class="text-xs text-gray-500 mt-1">Deplasman</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="p-12 text-center">
            <p class="text-gray-500">Bu hafta için maç bulunamadı</p>
          </div>
        </div>

        <!-- Stats -->
        <div class="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 class="font-semibold text-gray-900 mb-4">Genel Durum</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-white p-4 rounded-lg border border-gray-200">
              <p class="text-xs text-gray-600 mb-1">Toplam Maç</p>
              <p class="text-2xl font-bold text-gray-900">96</p>
            </div>
            <div class="bg-white p-4 rounded-lg border border-gray-200">
              <p class="text-xs text-gray-600 mb-1">Oynanan</p>
              <p class="text-2xl font-bold text-green-600">
                {{ playedMatchesCount }}
              </p>
            </div>
            <div class="bg-white p-4 rounded-lg border border-gray-200">
              <p class="text-xs text-gray-600 mb-1">Oynanmayan</p>
              <p class="text-2xl font-bold text-orange-600">
                {{ 96 - playedMatchesCount }}
              </p>
            </div>
            <div class="bg-white p-4 rounded-lg border border-gray-200">
              <p class="text-xs text-gray-600 mb-1">İlerleme</p>
              <p class="text-2xl font-bold text-blue-600">
                {{ Math.round((playedMatchesCount / 96) * 100) }}%
              </p>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <p class="text-gray-600 mb-4">Henüz fikstür oluşturulmadı</p>
        <p class="text-sm text-gray-500 mb-6">Lütfen önce kura çekimi yapın</p>
      </div>
    </div>
  </div>
</template>

<script>
import { leagueApi, playApi, fixtureApi } from "@/services/service";

export default {
  name: "FixturesPage",
  data() {
    return {
      groups: [],
      leagueId: null,
      selectedWeek: 1,
      selectedGroup: null,
      weekFixtures: [],
      loading: false,
      loadingWeekFixtures: false,
      playedMatchesCount: 0,
      nextPlayableWeek: 1,
    };
  },
  computed: {
    canPlayWeek() {
      return this.nextPlayableWeek <= 6;
    },
  },
  watch: {
    selectedWeek() {
      this.fetchWeekFixtures();
    },
    selectedGroup() {
      this.fetchWeekFixtures();
    },
  },
  mounted() {
    this.fetchFixtures();
  },
  methods: {
    async fetchFixtures() {
      this.loading = true;
      try {
        const leagueResponse = await leagueApi.detail();
        this.leagueId = leagueResponse.data.data?.id || leagueResponse.data.id;

        const groupsResponse = await leagueApi.getGroups(this.leagueId);
        this.groups =
          groupsResponse.data.data?.groups || groupsResponse.data.groups || [];

        if (this.groups.length > 0 && !this.selectedGroup) {
          this.selectedGroup = this.groups[0].group_id;
        }

        await this.calculatePlayedMatches();
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    async calculatePlayedMatches() {
      let played = 0;
      let nextWeek = 1;

      for (let week = 1; week <= 6; week++) {
        if (this.groups.length === 0) break;

        try {
          const response = await fixtureApi.getGroupWeekFixtures(
            this.groups[0].group_id,
            week,
            this.leagueId
          );
          const data = response.data.data || response.data;
          const matches = data.matches || [];

          const weekPlayed = matches.every((m) => m.played);
          if (weekPlayed) {
            played += matches.length * this.groups.length;
            nextWeek = week + 1;
          } else {
            break;
          }
        } catch (err) {
          break;
        }
      }

      this.playedMatchesCount = played;
      this.nextPlayableWeek = nextWeek;
    },

    async fetchWeekFixtures() {
      if (!this.selectedGroup || !this.selectedWeek) return;

      this.loadingWeekFixtures = true;
      try {
        const response = await fixtureApi.getGroupWeekFixtures(
          this.selectedGroup,
          this.selectedWeek,
          this.leagueId
        );
        const data = response.data.data || response.data;
        this.weekFixtures = data.matches || [];
      } catch (err) {
        console.error(err);
        this.weekFixtures = [];
      } finally {
        this.loadingWeekFixtures = false;
      }
    },

    async playWeek() {
      if (!this.canPlayWeek) return;

      this.loading = true;
      try {
        await playApi.playNextGroupWeek({ league_id: this.leagueId });

        await this.fetchFixtures();
        await this.fetchWeekFixtures();
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    getGroupName(groupId) {
      const group = this.groups.find((g) => g.group_id === groupId);
      return group ? group.group_name : "Grup";
    },

    formatDate(date) {
      if (!date) return "";
      const d = new Date(date);
      return d.toLocaleDateString("tr-TR", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
  },
};
</script>
