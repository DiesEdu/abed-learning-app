import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "@/views/Dashboard.vue";
import CourseDetail from "@/views/CourseDetail.vue";
import LessonView from "@/views/LessonView.vue";
import QuizView from "@/views/QuizView.vue";
import QuizResult from "@/views/QuizResult.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "Dashboard",
      component: Dashboard,
    },
    {
      path: "/course/:id",
      name: "CourseDetail",
      component: CourseDetail,
      props: true,
    },
    {
      path: "/course/:courseId/lesson/:lessonId",
      name: "LessonView",
      component: LessonView,
      props: true,
    },
    {
      path: "/quiz/:quizId",
      name: "QuizView",
      component: QuizView,
      props: true,
    },
    {
      path: "/quiz/:quizId/result",
      name: "QuizResult",
      component: QuizResult,
      props: true,
    },
  ],
});

export default router;
