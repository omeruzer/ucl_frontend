<template>
    <div class="space-y-6">
      <div class="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
        <div class="flex items-center justify-between mb-8">
          <div class="flex items-center space-x-4">
            <button
              @click="$router.back()"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
            >
              Geri
            </button>
            <div>
              <h2 class="text-2xl font-bold text-gray-900">
                {{ team?.name || 'Takım Fikstürü' }}
              </h2>
              <p v-if="team" class="text-sm text-gray-600 mt-1">
                {{ team.country_code }} · Güç: {{ team.power }} · Torba {{ team.pot }}
              </p>
            </div>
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
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
        </div>
  
        <div v-else-if="fixtures.length > 0" class="space-y-6">
          <!-- Summary Stats -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p class="text-xs text-gray-600 mb-1">Toplam Maç</p>
              <p class="text-2xl font-bold text-gray-900">{{ fixtures.length }}</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <p class="text-xs text-gray-600 mb-1">Galibiyet</p>
              <p class="text-2xl font-bold text-green-600">{{ stats.wins }}</p>
            </div>
            <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p class="text-xs text-gray-600 mb-1">Beraberlik</p>
              <p class="text-2xl font-bold text-yellow-600">{{ stats.draws }}</p>
            </div>
            <div class="bg-red-50 p-4 rounded-lg border border-red-200">
              <p class="text-xs text-gray-600 mb-1">Mağlubiyet</p>
              <p class="text-2xl font-bold text-red-600">{{ stats.losses }}</p>
            </div>
          </div>
  
          <!-- Fixtures by Stage -->
          <div class="space-y-6">
            <div v-for="(stageFixtures, stage) in fixturesByStage" :key="stage">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">
                {{ getStageName(stage) }}
              </h3>
  
              <div class="space-y-3">
                <div
                  v-for="fixture in stageFixtures"
                  :key="fixture.id"
                  class="bg-gray-50 p-4 rounded-lg border-l-4"
                  :class="{
                    'border-green-500 bg-green-50': isWin(fixture),
                    'border-yellow-500 bg-yellow-50': isDraw(fixture),
                    'border-red-500 bg-red-50': isLoss(fixture),
                    'border-gray-200': !fixture.score,
                  }"
                >
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center space-x-4 flex-1">
                      <div
                        class="text-right flex-1"
                        :class="{ 'font-semibold': fixture.home_team_id == teamId }"
                      >
                        <p class="text-sm text-gray-900">
                          {{ fixture.home_team?.name }}
                          <span v-if="fixture.home_team_id == teamId" class="text-xs text-blue-600">
                            (Ev)
                          </span>
                        </p>
                      </div>
  
                      <div class="text-center">
                        <div
                          v-if="fixture.score"
                          class="text-xl font-bold"
                          :class="{
                            'text-green-600': isWin(fixture),
                            'text-yellow-600': isDraw(fixture),
                            'text-red-600': isLoss(fixture),
                          }"
                        >
                          {{ fixture.score.home_team_score }} - {{ fixture.score.away_team_score }}
                        </div>
                        <div v-else class="text-lg text-gray-400 font-medium">vs</div>
                      </div>
  
                      <div
                        class="text-left flex-1"
                        :class="{ 'font-semibold': fixture.away_team_id == teamId }"
                      >
                        <p class="text-sm text-gray-900">
                          {{ fixture.away_team?.name }}
                          <span v-if="fixture.away_team_id == teamId" class="text-xs text-blue-600">
                            (Deplasman)
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
  
                  <div class="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
                    <span v-if="stage === 'group'">Hafta {{ fixture.week }}</span>
                    <span v-else-if="fixture.leg">{{ fixture.leg }}. Maç</span>
                    <span>{{ formatDate(fixture.match_date) }}</span>
                    <span
                      v-if="fixture.score"
                      class="px-2 py-1 rounded font-medium"
                      :class="{
                        'bg-green-100 text-green-700': isWin(fixture),
                        'bg-yellow-100 text-yellow-700': isDraw(fixture),
                        'bg-red-100 text-red-700': isLoss(fixture),
                      }"
                    >
                      {{ getResult(fixture) }}
                    </span>
                    <span v-else class="bg-gray-100 text-gray-600 px-2 py-1 rounded font-medium">
                      Oynanmadı
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div v-else class="text-center py-12">
          <p class="text-gray-600 mb-4">Bu takım için henüz fikstür oluşturulmadı</p>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { teamApi } from '@/services/service';
  
  export default {
    name: 'TeamFixturePage',
    props: {
      teamId: {
        type: [String, Number],
        required: true,
      },
    },
    data() {
      return {
        team: null,
        fixtures: [],
        loading: false,
      };
    },
    computed: {
      stats() {
        let wins = 0;
        let draws = 0;
        let losses = 0;
  
        this.fixtures.forEach((fixture) => {
          if (!fixture.score) return;
  
          const homeScore = fixture.score.home_team_score;
          const awayScore = fixture.score.away_team_score;
          const isHome = fixture.home_team_id == this.teamId;
  
          if (homeScore === awayScore) {
            draws++;
          } else if ((isHome && homeScore > awayScore) || (!isHome && awayScore > homeScore)) {
            wins++;
          } else {
            losses++;
          }
        });
  
        return { wins, draws, losses };
      },
      fixturesByStage() {
        const grouped = {};
        this.fixtures.forEach((fixture) => {
          const stage = fixture.stage || 'group';
          if (!grouped[stage]) grouped[stage] = [];
          grouped[stage].push(fixture);
        });
        return grouped;
      },
    },
    mounted() {
      this.fetchFixtures();
    },
    methods: {
      async fetchFixtures() {
        this.loading = true;
        try {
          const response = await teamApi.fixture(this.teamId);
          const data = response.data.data || response.data;
          this.fixtures = data || [];
  
          if (this.fixtures.length > 0) {
            const firstFixture = this.fixtures[0];
            if (firstFixture.home_team_id == this.teamId) {
              this.team = firstFixture.homeTeam;
            } else {
              this.team = firstFixture.awayTeam;
            }
          }
        } catch (err) {
          console.error(err);
        } finally {
          this.loading = false;
        }
      },
      isWin(fixture) {
        if (!fixture.score) return false;
        const isHome = fixture.home_team_id == this.teamId;
        return isHome
          ? fixture.score.home_team_score > fixture.score.away_team_score
          : fixture.score.away_team_score > fixture.score.home_team_score;
      },
      isDraw(fixture) {
        if (!fixture.score) return false;
        return fixture.score.home_team_score === fixture.score.away_team_score;
      },
      isLoss(fixture) {
        if (!fixture.score) return false;
        const isHome = fixture.home_team_id == this.teamId;
        return isHome
          ? fixture.score.home_team_score < fixture.score.away_team_score
          : fixture.score.away_team_score < fixture.score.home_team_score;
      },
      getResult(fixture) {
        if (this.isWin(fixture)) return 'G';
        if (this.isDraw(fixture)) return 'B';
        if (this.isLoss(fixture)) return 'M';
        return '-';
      },
      getStageName(stage) {
        const names = {
          group: 'Grup Aşaması',
          round_of_16: 'Son 16',
          quarter_final: 'Çeyrek Final',
          semi_final: 'Yarı Final',
          final: 'Final',
        };
        return names[stage] || stage;
      },
      formatDate(date) {
        if (!date) return '';
        const d = new Date(date);
        return d.toLocaleDateString('tr-TR', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
      },
    },
  };
  </script>