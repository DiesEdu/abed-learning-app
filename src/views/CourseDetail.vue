<template>
  <div class="course-detail">
    <!-- Animated Header -->
    <div class="header-luxury py-5 mb-4 position-relative overflow-hidden">
      <div class="header-bg-pattern"></div>
      <div class="header-glow"></div>

      <div class="container position-relative z-1">
        <nav aria-label="breadcrumb" class="fade-in-up">
          <ol class="breadcrumb mb-4">
            <li class="breadcrumb-item">
              <router-link
                to="/"
                class="text-decoration-none text-white-75 hover-white"
              >
                <i class="bi bi-house-door"></i> Dashboard
              </router-link>
            </li>
            <li class="breadcrumb-item active text-white" aria-current="page">
              {{ course?.title }}
            </li>
          </ol>
        </nav>

        <div class="row align-items-center" v-if="course">
          <div class="col-md-8 fade-in-up">
            <span class="badge badge-premium mb-3 fs-6 px-3 py-2">
              <i class="bi bi-tag me-1"></i> {{ course.category }}
            </span>
            <h1 class="display-5 fw-bold mb-3 text-white hero-title">
              {{ course.title }}
            </h1>
            <p class="lead text-white-75 mb-4">{{ course.description }}</p>
            <div class="d-flex gap-4 text-white-75 stats-row">
              <span class="stat-item">
                <i class="bi bi-book me-2 text-info"></i>
                <strong class="text-white">{{ course.totalLessons }}</strong>
                lessons
              </span>
              <span class="stat-item">
                <i class="bi bi-check-circle me-2 text-success"></i>
                <strong class="text-white">{{
                  course.completedLessons
                }}</strong>
                completed
              </span>
              <span class="stat-item">
                <i class="bi bi-graph-up me-2 text-warning"></i>
                <strong class="text-white">{{ course.progress }}%</strong>
                progress
              </span>
            </div>
          </div>
          <div class="col-md-4 mt-4 mt-md-0 fade-in-up fade-in-up-delay-1">
            <div class="progress-card glass rounded-4 p-4">
              <h5 class="fw-bold mb-3 text-white">
                <i class="bi bi-speedometer2 me-2 text-info"></i>
                Your Progress
              </h5>
              <div class="progress-luxury mb-3" style="height: 16px">
                <div
                  class="progress-bar progress-animated"
                  :style="{ width: course.progress + '%' }"
                >
                  <span class="progress-text">{{ course.progress }}%</span>
                </div>
              </div>
              <p class="text-white-75 mb-0">
                {{ course.completedLessons }} of
                {{ course.totalLessons }} lessons completed
              </p>

              <!-- Milestone Dots -->
              <div class="milestone-dots mt-3">
                <div
                  v-for="n in 5"
                  :key="n"
                  class="milestone-dot"
                  :class="{ active: course.progress >= n * 20 }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="row">
        <!-- Lessons List -->
        <div class="col-lg-8">
          <div
            class="d-flex justify-content-between align-items-center mb-4 reveal"
          >
            <h2 class="h3 mb-0 d-flex align-items-center">
              <span class="icon-wrapper me-3">
                <i class="bi bi-list-check text-primary"></i>
              </span>
              Course Content
            </h2>
            <span class="badge bg-light text-dark fs-6 px-3 py-2">
              <i class="bi bi-collection me-1"></i> {{ lessons.length }} lessons
            </span>
          </div>

          <div class="lessons-list">
            <div
              v-for="(lesson, index) in lessons"
              :key="lesson.id"
              class="card mb-3 lesson-card-luxury position-relative overflow-hidden reveal"
              :class="{
                'lesson-completed': lesson.isCompleted,
                'lesson-active': !lesson.isCompleted,
              }"
              :style="{ animationDelay: `${index * 50}ms` }"
            >
              <!-- Side Indicator -->
              <div
                class="side-indicator"
                :class="lesson.isCompleted ? 'bg-success' : 'bg-primary'"
              ></div>

              <div class="card-body p-4">
                <div class="d-flex align-items-start">
                  <!-- Lesson Number/Status -->
                  <div class="lesson-status me-4">
                    <div
                      class="status-circle"
                      :class="lesson.isCompleted ? 'completed' : 'pending'"
                    >
                      <i
                        :class="
                          lesson.isCompleted
                            ? 'bi bi-check-lg'
                            : 'bi bi-play-fill'
                        "
                      ></i>
                    </div>
                    <div class="lesson-number">{{ index + 1 }}</div>
                  </div>

                  <div class="flex-grow-1">
                    <div
                      class="d-flex justify-content-between align-items-start flex-wrap gap-2"
                    >
                      <div>
                        <h5
                          class="fw-bold mb-2 d-flex align-items-center flex-wrap gap-2"
                        >
                          {{ lesson.title }}
                          <span
                            class="badge lesson-type-badge"
                            :class="{
                              'type-video': lesson.type === 'video',
                              'type-reading': lesson.type === 'reading',
                              'type-quiz': lesson.type === 'quiz',
                            }"
                          >
                            <i
                              :class="{
                                'bi bi-camera-video': lesson.type === 'video',
                                'bi bi-file-text': lesson.type === 'reading',
                                'bi bi-question-circle': lesson.type === 'quiz',
                              }"
                            ></i>
                            {{ lesson.type }}
                          </span>
                        </h5>
                        <p class="text-muted mb-2">{{ lesson.content }}</p>
                        <span class="text-muted small">
                          <i class="bi bi-clock me-1"></i> {{ lesson.duration }}
                        </span>
                      </div>

                      <div class="d-flex gap-2 lesson-actions">
                        <button
                          v-if="lesson.type === 'quiz'"
                          class="btn btn-warning btn-premium rounded-pill"
                          @click="startQuiz(lesson)"
                        >
                          <i class="bi bi-pencil me-2"></i> Take Quiz
                        </button>
                        <router-link
                          v-else
                          :to="`/course/${courseId}/lesson/${lesson.id}`"
                          class="btn btn-primary btn-premium rounded-pill"
                        >
                          <i class="bi bi-play-fill me-2"></i> Start
                        </router-link>

                        <button
                          class="btn btn-status rounded-circle"
                          :class="
                            lesson.isCompleted
                              ? 'btn-success'
                              : 'btn-outline-secondary'
                          "
                          @click="toggleComplete(lesson.id)"
                          :title="
                            lesson.isCompleted
                              ? 'Mark as incomplete'
                              : 'Mark as complete'
                          "
                        >
                          <i
                            :class="
                              lesson.isCompleted
                                ? 'bi bi-check-circle-fill'
                                : 'bi bi-circle'
                            "
                          ></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="col-lg-4">
          <!-- Quizzes Card -->
          <div class="card sidebar-card mb-4 reveal">
            <div class="card-header sidebar-header">
              <h5 class="mb-0 d-flex align-items-center">
                <i class="bi bi-clipboard-check text-primary me-2"></i>
                Quizzes & Tests
              </h5>
            </div>
            <div class="card-body">
              <div
                v-if="quizzes.length === 0"
                class="text-muted text-center py-4"
              >
                <i class="bi bi-inbox fs-1 mb-2 d-block"></i>
                <p class="mb-0">No quizzes available</p>
              </div>
              <div v-else>
                <div
                  v-for="(quiz, index) in quizzes"
                  :key="quiz.id"
                  class="quiz-item p-3 mb-3 rounded-3"
                  :style="{ animationDelay: `${index * 100}ms` }"
                >
                  <div class="d-flex align-items-center mb-2">
                    <div class="quiz-icon me-3">
                      <i class="bi bi-clipboard-check"></i>
                    </div>
                    <div class="flex-grow-1">
                      <h6 class="mb-1 fw-bold">{{ quiz.title }}</h6>
                      <p class="text-muted small mb-0">
                        {{ quiz.questions.length }} questions
                      </p>
                    </div>
                  </div>
                  <div
                    class="d-flex align-items-center justify-content-between"
                  >
                    <span class="badge bg-info">
                      <i class="bi bi-clock me-1"></i> {{ quiz.timeLimit }} min
                    </span>
                    <button
                      class="btn btn-primary btn-sm rounded-pill"
                      @click="$router.push(`/quiz/${quiz.id}`)"
                    >
                      Start
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Quiz Results Card -->
          <div class="card sidebar-card reveal" v-if="quizResults.length > 0">
            <div class="card-header sidebar-header">
              <h5 class="mb-0 d-flex align-items-center">
                <i class="bi bi-graph-up text-primary me-2"></i>
                Your Results
              </h5>
            </div>
            <div class="card-body">
              <div
                v-for="result in quizResults"
                :key="result.quizId"
                class="result-item d-flex align-items-center justify-content-between p-3 mb-2 rounded-3"
              >
                <div>
                  <small class="fw-bold d-block">{{
                    getQuizTitle(result.quizId)
                  }}</small>
                  <p class="text-muted small mb-0">
                    {{ new Date(result.completedAt).toLocaleDateString() }}
                  </p>
                </div>
                <span
                  class="badge result-badge"
                  :class="
                    result.score >= 70 ? 'bg-success' : 'bg-warning text-dark'
                  "
                >
                  {{ result.score }}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCoursesStore } from "@/stores/courses";
import type { Lesson } from "@/types";

const props = defineProps<{
  id: string;
}>();

const route = useRoute();
const router = useRouter();
const coursesStore = useCoursesStore();

const courseId = computed(() => parseInt(props.id));
const course = computed(() => coursesStore.getCourseById(courseId.value));
const lessons = computed(() =>
  coursesStore.getLessonsByCourseId(courseId.value),
);
const quizzes = computed(() =>
  coursesStore.getQuizzesByCourseId(courseId.value),
);
const quizResults = computed(() =>
  coursesStore.getQuizResultsForCourse(courseId.value),
);

function toggleComplete(lessonId: number) {
  coursesStore.toggleLessonComplete(lessonId);
}

function startQuiz(lesson: Lesson) {
  const quiz = quizzes.value.find(
    (q) =>
      q.title.includes(lesson.title.split(" ")[0]) || q.title.includes("Quiz"),
  );
  if (quiz) {
    router.push(`/quiz/${quiz.id}`);
  }
}

function getQuizTitle(quizId: number): string {
  const quiz = coursesStore.getQuizById(quizId);
  return quiz?.title || "Unknown Quiz";
}

// Scroll reveal
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
</script>

<style scoped>
/* Header Luxury */
.header-luxury {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  position: relative;
}

.header-bg-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    radial-gradient(
      circle at 20% 50%,
      rgba(13, 110, 253, 0.1) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 50%,
      rgba(102, 16, 242, 0.1) 0%,
      transparent 50%
    );
  opacity: 0.5;
}

.header-glow {
  position: absolute;
  top: -50%;
  right: -20%;
  width: 600px;
  height: 600px;
  background: radial-gradient(
    circle,
    rgba(13, 110, 253, 0.2) 0%,
    transparent 70%
  );
  animation: glowRotate 20s linear infinite;
}

@keyframes glowRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.hero-title {
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.text-white-75 {
  color: rgba(255, 255, 255, 0.75);
}

.hover-white:hover {
  color: white !important;
}

.stats-row {
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  backdrop-filter: blur(10px);
}

/* Progress Card */
.progress-card {
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.progress-luxury {
  height: 16px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  overflow: hidden;
}

.progress-luxury .progress-bar {
  background: linear-gradient(90deg, #0d6efd, #0dcaf0, #20c997);
  background-size: 200% 100%;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.progress-text {
  font-size: 0.7rem;
  font-weight: bold;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.milestone-dots {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.milestone-dot {
  flex: 1;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  transition: all 0.3s ease;
}

.milestone-dot.active {
  background: linear-gradient(90deg, #0dcaf0, #20c997);
  box-shadow: 0 0 10px rgba(13, 202, 240, 0.5);
}

/* Icon Wrapper */
.icon-wrapper {
  width: 45px;
  height: 45px;
  background: linear-gradient(
    135deg,
    rgba(13, 110, 253, 0.1),
    rgba(13, 202, 240, 0.1)
  );
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
}

/* Lesson Cards */
.lesson-card-luxury {
  border: none;
  border-radius: 16px;
  background: white;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.lesson-card-luxury:hover {
  transform: translateX(8px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.side-indicator {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  transition: width 0.3s ease;
}

.lesson-card-luxury:hover .side-indicator {
  width: 6px;
}

.lesson-status {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.status-circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  transition: all 0.3s ease;
}

.status-circle.completed {
  background: linear-gradient(135deg, #20c997, #0dcaf0);
  color: white;
  box-shadow: 0 5px 15px rgba(32, 201, 151, 0.4);
}

.status-circle.pending {
  background: linear-gradient(135deg, #e9ecef, #dee2e6);
  color: #6c757d;
}

.lesson-number {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  font-weight: bold;
  color: #6c757d;
}

.lesson-type-badge {
  font-size: 0.7rem;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.type-video {
  background: linear-gradient(135deg, #0dcaf0, #0d6efd);
  color: white;
}

.type-reading {
  background: linear-gradient(135deg, #6c757d, #495057);
  color: white;
}

.type-quiz {
  background: linear-gradient(135deg, #ffc107, #fd7e14);
  color: white;
}

.lesson-actions {
  align-items: center;
}

.btn-status {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.btn-status:hover {
  transform: scale(1.1);
}

/* Sidebar Cards */
.sidebar-card {
  border: none;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.sidebar-header {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  padding: 1.25rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

/* Quiz Items */
.quiz-item {
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.quiz-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  border-color: rgba(13, 110, 253, 0.2);
}

.quiz-icon {
  width: 45px;
  height: 45px;
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.3rem;
}

/* Result Items */
.result-item {
  background: #f8f9fa;
  transition: all 0.3s ease;
}

.result-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.result-badge {
  font-size: 0.9rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
}

/* Button Premium */
.btn-premium {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  border: none;
}

.btn-premium::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  transition: left 0.5s ease;
}

.btn-premium:hover::before {
  left: 100%;
}

.btn-premium:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(13, 110, 253, 0.3);
}

/* Scroll Reveal */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* Fade In Up */
.fade-in-up {
  opacity: 0;
  animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

.fade-in-up-delay-1 {
  animation-delay: 0.2s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Badge Premium */
.badge-premium {
  background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(13, 110, 253, 0.3);
}
</style>
