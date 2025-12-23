<template>
  <div class="space-y-6">
    <div class="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">
            Playoff Eleme Turları
          </h2>
          <p class="text-sm text-gray-600 mt-1">İki maçlı eleme sistemi</p>
        </div>
        <button
          @click="refreshPlayoffs"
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

      <div v-else class="space-y-6">
        <!-- Stage Selector -->
        <div class="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div class="flex flex-wrap justify-center gap-3 mb-4">
            <button
              v-for="stage in playoffStages"
              :key="stage.key"
              @click="selectPlayoffStage(stage.key)"
              :class="
                currentPlayoffStage === stage.key
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
              "
              class="px-6 py-2 text-sm font-medium border rounded-lg transition-all"
            >
              {{ stage.name }}
            </button>
          </div>

          <div class="text-center">
            <p class="text-xs text-gray-600">{{ getCurrentStageInfo() }}</p>
          </div>
        </div>

        <!-- Playoff Content -->
        <div v-if="playoffMatches.length > 0">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-semibold text-gray-900">
              {{
                playoffStages.find((s) => s.key === currentPlayoffStage)?.name
              }}
            </h3>
            <span class="text-sm text-gray-600"
              >{{ playoffMatches.length }} Eşleşme</span
            >
          </div>

          <!-- 2 Column Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div
              v-for="(tie, index) in playoffMatches"
              :key="tie.leg_id"
              class="bg-white rounded-lg border border-gray-200 overflow-hidden"
            >
              <div
                class="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between"
              >
                <span class="font-medium text-gray-900"
                  >Eşleşme {{ index + 1 }}</span
                >
                <span
                  v-if="isMatchFinished(tie)"
                  class="text-xs font-medium text-green-600"
                >
                  Tamamlandı
                </span>
              </div>

              <div class="p-4 space-y-4">
                <div v-for="match in tie.matches" :key="match.fixture_id">
                  <p class="text-xs text-gray-500 mb-2 font-medium">
                    {{
                      currentPlayoffStage === "final"
                        ? "Final Maçı"
                        : `${match.leg}. Maç`
                    }}
                  </p>
                  <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div class="flex items-center justify-between">
                      <div class="flex-1 text-right pr-4">
                        <p class="font-semibold text-gray-900 text-sm">
                          {{ match.home.name }}
                        </p>
                      </div>
                      <div class="text-center px-4">
                        <p
                          v-if="match.played"
                          class="text-2xl font-bold text-gray-900"
                        >
                          {{ match.home.score }} - {{ match.away.score }}
                        </p>
                        <p v-else class="text-xl text-gray-400 font-medium">
                          vs
                        </p>
                      </div>
                      <div class="flex-1 text-left pl-4">
                        <p class="font-semibold text-gray-900 text-sm">
                          {{ match.away.name }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Aggregate Score -->
                <div
                  v-if="currentPlayoffStage !== 'final' && isMatchFinished(tie)"
                  class="bg-blue-50 p-3 rounded-lg border border-blue-200"
                >
                  <p class="text-center text-xs text-gray-600 mb-1">
                    Toplam Skor
                  </p>
                  <p class="text-center text-base font-bold text-gray-900">
                    {{ calculateAggregate(tie) }}
                  </p>
                  <p class="text-center text-xs text-gray-600 mt-1">
                    {{ getWinnerName(tie) }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex justify-center space-x-4">
            <button
              v-if="!isPlayoffStageFinished()"
              @click="playPlayoffNextLeg"
              :disabled="loading"
              class="px-8 py-3 text-base font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-all disabled:opacity-50"
            >
              {{
                currentPlayoffStage === "final"
                  ? "Finali Oyna"
                  : "Sonraki Maçları Oyna"
              }}
            </button>
            <button
              v-if="isPlayoffStageFinished() && currentPlayoffStage !== 'final'"
              @click="advancePlayoffStage"
              :disabled="loading"
              class="px-8 py-3 text-base font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
            >
              Sonraki Tura Geç
            </button>
            <button
              v-if="currentPlayoffStage === 'final' && isPlayoffStageFinished()"
              @click="showChampion"
              class="px-8 py-3 text-base font-semibold text-white bg-yellow-600 rounded-lg hover:bg-yellow-700 transition-all"
            >
              Şampiyonu Göster
            </button>
          </div>
        </div>

        <!-- No Matches - Only show button if previous stage is finished -->
        <div
          v-else
          class="text-center py-12 bg-gray-50 rounded-lg border border-gray-200"
        >
          <h3 class="text-lg font-semibold text-gray-900 mb-2">
            Eşleşmeler Oluşturulmadı
          </h3>
          <p class="text-gray-600 mb-6">{{ getPreviousStageMessage() }}</p>
          <button
            v-if="canCreateStage"
            @click="createCurrentPlayoffStage"
            :disabled="loading"
            class="px-8 py-3 text-base font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            Eşleşmeleri Oluştur
          </button>
          <p v-else class="text-sm text-red-600 font-medium">
            {{ getBlockReasonMessage() }}
          </p>
        </div>

        <!-- Champion Display -->
        <div
          v-if="champion"
          class="bg-gradient-to-br from-yellow-50 to-orange-50 p-12 rounded-lg border-2 border-yellow-400 text-center"
        >
          <h3 class="text-3xl font-bold text-gray-900 mb-4">Şampiyon</h3>
          <p class="text-4xl font-black text-yellow-600 mb-4">
            {{ champion.team_name }}
          </p>
          <p class="text-gray-700">Şampiyonlar Ligi Kupası Sahibi</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { leagueApi, playoffApi, fixtureApi } from "@/services/service";

export default {
  name: "PlayoffsPage",
  data() {
    return {
      currentPlayoffStage: "r16",
      playoffMatches: [],
      playoffStages: [
        { key: "r16", name: "Son 16", teams: 16 },
        { key: "qf", name: "Çeyrek Final", teams: 8 },
        { key: "sf", name: "Yarı Final", teams: 4 },
        { key: "final", name: "Final", teams: 2 },
      ],
      champion: null,
      leagueId: null,
      loading: false,
      groupStageFinished: false,
      previousStageFinished: false,
    };
  },
  computed: {
    canCreateStage() {
      if (this.currentPlayoffStage === "r16") {
        return this.groupStageFinished;
      }
      return this.previousStageFinished;
    },
  },
  mounted() {
    this.initialize();
  },
  methods: {
    async initialize() {
      try {
        const leagueResponse = await leagueApi.detail();
        this.leagueId = leagueResponse.data.data?.id || leagueResponse.data.id;

        await this.checkPreviousStage();
        await this.fetchPlayoffMatches(this.currentPlayoffStage);
      } catch (err) {
        console.error(err);
      }
    },

    async checkPreviousStage() {
      if (this.currentPlayoffStage === "r16") {
        await this.checkGroupStageFinished();
      } else {
        await this.checkPreviousPlayoffStage();
      }
    },

    async checkGroupStageFinished() {
      try {
        const groupsResponse = await leagueApi.getGroups(this.leagueId);
        const groups =
          groupsResponse.data.data?.groups || groupsResponse.data.groups || [];

        if (groups.length === 0) {
          this.groupStageFinished = false;
          return;
        }

        let allWeeksPlayed = true;
        for (let week = 1; week <= 6; week++) {
          try {
            const response = await fixtureApi.getGroupWeekFixtures(
              groups[0].group_id,
              week,
              this.leagueId
            );
            const data = response.data.data || response.data;
            const matches = data.matches || [];

            if (!matches.every((m) => m.played)) {
              allWeeksPlayed = false;
              break;
            }
          } catch (err) {
            allWeeksPlayed = false;
            break;
          }
        }

        this.groupStageFinished = allWeeksPlayed;
      } catch (err) {
        this.groupStageFinished = false;
      }
    },

    async checkPreviousPlayoffStage() {
      const stageOrder = ["r16", "qf", "sf", "final"];
      const currentIndex = stageOrder.indexOf(this.currentPlayoffStage);

      if (currentIndex === 0) {
        this.previousStageFinished = true;
        return;
      }

      const previousStage = stageOrder[currentIndex - 1];

      try {
        let response;
        switch (previousStage) {
          case "r16":
            response = await playoffApi.getR16Matches(this.leagueId);
            break;
          case "qf":
            response = await playoffApi.getQFMatches(this.leagueId);
            break;
          case "sf":
            response = await playoffApi.getSFMatches(this.leagueId);
            break;
        }

        const data = response.data.data || response.data;
        const ties = data.ties || [];

        if (ties.length === 0) {
          this.previousStageFinished = false;
          return;
        }

        this.previousStageFinished = ties.every((tie) =>
          tie.matches.every((m) => m.played)
        );
      } catch (err) {
        this.previousStageFinished = false;
      }
    },

    async selectPlayoffStage(stageKey) {
      this.currentPlayoffStage = stageKey;
      this.champion = null;
      await this.checkPreviousStage();
      await this.fetchPlayoffMatches(stageKey);
    },

    async fetchPlayoffMatches(stageKey) {
      this.loading = true;
      try {
        let response;
        switch (stageKey) {
          case "r16":
            response = await playoffApi.getR16Matches(this.leagueId);
            break;
          case "qf":
            response = await playoffApi.getQFMatches(this.leagueId);
            break;
          case "sf":
            response = await playoffApi.getSFMatches(this.leagueId);
            break;
          case "final":
            response = await playoffApi.getFinalMatch(this.leagueId);
            break;
        }

        const data = response.data.data || response.data;
        this.playoffMatches = data.ties || [];
      } catch (err) {
        if (err.status === 404) {
          this.playoffMatches = [];
        } else {
          console.error(err);
        }
      } finally {
        this.loading = false;
      }
    },

    async createCurrentPlayoffStage() {
      this.loading = true;
      try {
        switch (this.currentPlayoffStage) {
          case "r16":
            await playoffApi.createR16({ league_id: this.leagueId });
            break;
          case "qf":
            await playoffApi.createQF({ league_id: this.leagueId });
            break;
          case "sf":
            await playoffApi.createSF({ league_id: this.leagueId });
            break;
          case "final":
            await playoffApi.createFinal({ league_id: this.leagueId });
            break;
        }

        await this.fetchPlayoffMatches(this.currentPlayoffStage);
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    async playPlayoffNextLeg() {
      this.loading = true;
      try {
        switch (this.currentPlayoffStage) {
          case "r16":
            await playoffApi.playR16NextLeg({ league_id: this.leagueId });
            break;
          case "qf":
            await playoffApi.playQFNextLeg({ league_id: this.leagueId });
            break;
          case "sf":
            await playoffApi.playSFNextLeg({ league_id: this.leagueId });
            break;
          case "final":
            await playoffApi.playFinal({ league_id: this.leagueId });
            break;
        }

        await this.fetchPlayoffMatches(this.currentPlayoffStage);
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    isMatchFinished(tie) {
      return tie.matches.every((m) => m.played);
    },

    isPlayoffStageFinished() {
      if (this.playoffMatches.length === 0) return false;
      return this.playoffMatches.every((tie) => this.isMatchFinished(tie));
    },

    async advancePlayoffStage() {
      const stageOrder = ["r16", "qf", "sf", "final"];
      const currentIndex = stageOrder.indexOf(this.currentPlayoffStage);
      if (currentIndex < stageOrder.length - 1) {
        const nextStage = stageOrder[currentIndex + 1];
        this.currentPlayoffStage = nextStage;
        await this.checkPreviousStage();
        await this.fetchPlayoffMatches(nextStage);
      }
    },

    calculateAggregate(tie) {
      const teams = {};
      tie.matches.forEach((match) => {
        teams[match.home.id] =
          (teams[match.home.id] || 0) + (match.home.score || 0);
        teams[match.away.id] =
          (teams[match.away.id] || 0) + (match.away.score || 0);
      });

      const teamIds = Object.keys(teams);
      const t1Name = tie.matches[0].home.name;
      const t2Name = tie.matches[0].away.name;
      return `${t1Name} ${teams[teamIds[0]]} - ${teams[teamIds[1]]} ${t2Name}`;
    },

    getWinnerName(tie) {
      const teams = {};
      tie.matches.forEach((match) => {
        teams[match.home.id] = {
          name: match.home.name,
          score: (teams[match.home.id]?.score || 0) + (match.home.score || 0),
        };
        teams[match.away.id] = {
          name: match.away.name,
          score: (teams[match.away.id]?.score || 0) + (match.away.score || 0),
        };
      });

      const teamIds = Object.keys(teams);
      return teams[teamIds[0]].score > teams[teamIds[1]].score
        ? teams[teamIds[0]].name
        : teams[teamIds[1]].name;
    },

    async showChampion() {
      this.loading = true;
      try {
        const response = await playoffApi.getChampion(this.leagueId);
        const data = response.data.data || response.data;
        this.champion = data.champion;
      } catch (err) {
        console.error(err);
      } finally {
        this.loading = false;
      }
    },

    refreshPlayoffs() {
      this.initialize();
    },

    getCurrentStageInfo() {
      const stage = this.playoffStages.find(
        (s) => s.key === this.currentPlayoffStage
      );
      if (!stage) return "";

      if (this.currentPlayoffStage === "final") {
        return "Tek maç - Şampiyon belirleniyor";
      }
      return `${stage.teams} takım - İki maçlı eleme`;
    },

    getPreviousStageMessage() {
      if (this.currentPlayoffStage === "r16") {
        return "Grup maçlarının tamamlanması bekleniyor";
      }
      const stageNames = {
        qf: "Son 16",
        sf: "Çeyrek Final",
        final: "Yarı Final",
      };
      return `${stageNames[this.currentPlayoffStage]} turunu tamamlayın`;
    },

    getBlockReasonMessage() {
      if (this.currentPlayoffStage === "r16") {
        return "6 haftalık grup maçları tamamlanmalı";
      }
      return "Önceki tur tamamlanmalı";
    },
  },
};
</script>
