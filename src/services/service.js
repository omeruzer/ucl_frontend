// src/services/service.js
import axios from "axios";
import { URL } from "./url";
import { BASE_URL } from "@/constant/constant";

// axios client (React'teki client aynısı)
const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: null,
  },
  timeout: 10000,
});

// token interceptor
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// error interceptor (basit)
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject({
        message: "Sunucuya bağlanılamıyor. İnternet bağlantını kontrol et.",
      });
    }

    if (
      error.response.status === 401 &&
      window.location.pathname !== "/login"
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
      return Promise.reject({
        message: "Oturum süren doldu. Tekrar giriş yap.",
      });
    }

    return Promise.reject(
      error.response.data || { message: "Bir hata oluştu." }
    );
  }
);

/**
 * LEAGUE API
 */
export const leagueApi = {
  detail() {
    return client.get(URL.leagueDetail);
  },
  drawGroupsAndFixture(body) {
    // body: { league_id: number }
    return client.post(URL.drawGroupsAndFixture, body);
  },
  getGroups(leagueId) {
    return client.get(URL.getGroups(leagueId));
  },
  resetLeague() {
    return client.get(URL.resetLeague);
  },
};

/**
 * TEAM API
 */
export const teamApi = {
  all() {
    return client.get(URL.teams);
  },
  pot() {
    return client.get(URL.teamPot);
  },
  fixture(teamId) {
    return client.get(URL.teamFixture(teamId));
  },
};

/**
 * PLAY API
 */
export const playApi = {
  playNextGroupWeek(body) {
    // body: { league_id: number } (senin backend ne bekliyorsa)
    return client.post(URL.playNextGroupWeek, body);
  },
};

/**
 * FIXTURE API
 */
export const fixtureApi = {
  getGroupWeekFixtures(groupId, week, leagueId) {
    return client.get(URL.groupWeekFixtures(groupId, week, leagueId));
  },
};

/**
 * PLAYOFF API
 */
export const playoffApi = {
  // R16
  createR16(body) {
    return client.post(URL.r16Create, body); // body: { league_id }
  },
  playR16NextLeg(body) {
    return client.post(URL.r16PlayNextLeg, body); // body: { league_id }
  },
  getR16Matches(leagueId) {
    return client.get(URL.r16Matches(leagueId));
  },

  // QF
  createQF(body) {
    return client.post(URL.qfCreate, body);
  },
  playQFNextLeg(body) {
    return client.post(URL.qfPlayNextLeg, body);
  },
  getQFMatches(leagueId) {
    return client.get(URL.qfMatches(leagueId));
  },

  // SF
  createSF(body) {
    return client.post(URL.sfCreate, body);
  },
  playSFNextLeg(body) {
    return client.post(URL.sfPlayNextLeg, body);
  },
  getSFMatches(leagueId) {
    return client.get(URL.sfMatches(leagueId));
  },

  // FINAL
  createFinal(body) {
    return client.post(URL.finalCreate, body);
  },
  playFinal(body) {
    return client.post(URL.finalPlay, body);
  },
  getFinalMatch(leagueId) {
    return client.get(URL.finalMatch(leagueId));
  },

  // CHAMPION
  getChampion(leagueId) {
    return client.get(URL.getChampion(leagueId));
  },
};
export const predictionApi = {
  getPredictions() {
    return client.get(URL.predictions);
  },
};

export default client;
