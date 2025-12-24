import axios from "axios";
import { URL } from "./url";
import { BASE_URL } from "@/constant/constant";

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: null,
  },
  timeout: 10000,
});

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

export const leagueApi = {
  detail() {
    return client.get(URL.leagueDetail);
  },
  drawGroupsAndFixture(body) {
    return client.post(URL.drawGroupsAndFixture, body);
  },
  getGroups(leagueId) {
    return client.get(URL.getGroups(leagueId));
  },
  resetLeague() {
    return client.get(URL.resetLeague);
  },
};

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


export const playApi = {
  playNextGroupWeek(body) {
    return client.post(URL.playNextGroupWeek, body);
  },
};


export const fixtureApi = {
  getGroupWeekFixtures(groupId, week, leagueId) {
    return client.get(URL.groupWeekFixtures(groupId, week, leagueId));
  },
};

export const playoffApi = {
  createR16(body) {
    return client.post(URL.r16Create, body);
  },
  playR16NextLeg(body) {
    return client.post(URL.r16PlayNextLeg, body);
  },
  getR16Matches(leagueId) {
    return client.get(URL.r16Matches(leagueId));
  },
  createQF(body) {
    return client.post(URL.qfCreate, body);
  },
  playQFNextLeg(body) {
    return client.post(URL.qfPlayNextLeg, body);
  },
  getQFMatches(leagueId) {
    return client.get(URL.qfMatches(leagueId));
  },
  createSF(body) {
    return client.post(URL.sfCreate, body);
  },
  playSFNextLeg(body) {
    return client.post(URL.sfPlayNextLeg, body);
  },
  getSFMatches(leagueId) {
    return client.get(URL.sfMatches(leagueId));
  },
  createFinal(body) {
    return client.post(URL.finalCreate, body);
  },
  playFinal(body) {
    return client.post(URL.finalPlay, body);
  },
  getFinalMatch(leagueId) {
    return client.get(URL.finalMatch(leagueId));
  },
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
