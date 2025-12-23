<template>
    <div class="space-y-6">
      <div class="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Takımlar</h2>
            <p class="text-sm text-gray-600 mt-1">{{ teams.length }} katılımcı takım</p>
          </div>
        </div>
  
        <div v-if="loading" class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
        </div>
  
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="(team, index) in teams"
            :key="team.id"
            @click="viewTeamFixtures(team.id)"
            class="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-sm transition-all duration-200 cursor-pointer"
          >
            <div class="flex items-start justify-between mb-3">
              <div class="flex-1">
                <div class="flex items-center space-x-2 mb-1">
                  <h3 class="font-semibold text-gray-900 text-sm">{{ team.name }}</h3>
                </div>
                <p class="text-xs text-gray-500">{{ team.country_code }}</p>
              </div>
            </div>
            <div class="flex items-center justify-between pt-3 border-t border-gray-100">
              <span class="text-xs text-gray-600">Güç: {{ team.power }}</span>
              <span class="text-xs text-gray-600">Torba {{ team.pot }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { teamApi } from '@/services/service';
  
  export default {
    name: 'TeamsPage',
    data() {
      return {
        teams: [],
        loading: false,
      };
    },
    mounted() {
      this.fetchTeams();
    },
    methods: {
      async fetchTeams() {
        this.loading = true;
        try {
          const response = await teamApi.all();
          this.teams = response.data.data || response.data || [];
        } catch (err) {
          console.error(err);
        } finally {
          this.loading = false;
        }
      },
      viewTeamFixtures(teamId) {
        this.$router.push({ name: 'team-fixtures', params: { teamId } });
      },
    },
  };
  </script>