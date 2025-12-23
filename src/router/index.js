import { createRouter, createWebHistory } from "vue-router";
import HomePage from "@/views/HomePage.vue";
import TeamsPage from "@/views/TeamsPage.vue";
import GroupsPage from "@/views/GroupsPage.vue";
import FixturesPage from "@/views/FixturesPage.vue";
import PlayoffsPage from "@/views/PlayoffsPage.vue";
import TeamFixturePage from "@/views/TeamFixturePage.vue";
import PredictionsPage from "@/views/PredictionsPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomePage,
    },
    {
      path: "/teams",
      name: "teams",
      component: TeamsPage,
    },
    {
      path: "/teams/:teamId/fixtures",
      name: "team-fixtures",
      component: TeamFixturePage,
      props: true,
    },
    {
      path: "/groups",
      name: "groups",
      component: GroupsPage,
    },
    {
      path: "/fixtures",
      name: "fixtures",
      component: FixturesPage,
    },
    {
      path: "/playoffs",
      name: "playoffs",
      component: PlayoffsPage,
    },
    {
      path: "/predictions",
      name: "predictions",
      component: PredictionsPage,
    },
  ],
});

export default router;
