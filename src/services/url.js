import { BASE_URL } from "@/constant/constant";

const baseUrl = BASE_URL;

export const URL = {
  leagueDetail: `${baseUrl}/league/detail`,
  drawGroupsAndFixture: `${baseUrl}/league/draw-groups-and-fixture`,
  getGroups: (leagueId) => `${baseUrl}/league/get-groups/${leagueId}`,
  resetLeague: `${baseUrl}/league/reset`,

  teams: `${baseUrl}/team`,
  teamPot: `${baseUrl}/team/pot`,
  teamFixture: (teamId) => `${baseUrl}/team/fixture/${teamId}`,

  playNextGroupWeek: `${baseUrl}/play/group-week-matches`,

  groupWeekFixtures: (groupId, week, leagueId) =>
    `${baseUrl}/fixture/group/${groupId}/week/${week}/league/${leagueId}`,

  r16Create: `${baseUrl}/playoffs/r16/create`,
  r16PlayNextLeg: `${baseUrl}/playoffs/r16/play-next-leg`,
  r16Matches: (leagueId) => `${baseUrl}/playoffs/r16/matches/${leagueId}`,

  qfCreate: `${baseUrl}/playoffs/qf/create`,
  qfPlayNextLeg: `${baseUrl}/playoffs/qf/play-next-leg`,
  qfMatches: (leagueId) => `${baseUrl}/playoffs/qf/matches/${leagueId}`,

  sfCreate: `${baseUrl}/playoffs/sf/create`,
  sfPlayNextLeg: `${baseUrl}/playoffs/sf/play-next-leg`,
  sfMatches: (leagueId) => `${baseUrl}/playoffs/sf/matches/${leagueId}`,

  finalCreate: `${baseUrl}/playoffs/final/create`,
  finalPlay: `${baseUrl}/playoffs/final/play`,
  finalMatch: (leagueId) => `${baseUrl}/playoffs/final/match/${leagueId}`,

  getChampion: (leagueId) => `${baseUrl}/get-champion/${leagueId}`,

  predictions: `${baseUrl}/predictions`,
};
