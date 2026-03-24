<template>
  <div class="quiz-view">
    <!-- Animated Breadcrumb -->
    <div class="breadcrumb-luxury py-3 mb-4">
      <div class="container">
        <nav aria-label="breadcrumb" class="fade-in-up">
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item">
              <router-link to="/" class="text-decoration-none">
                <i class="bi bi-house-door"></i> Dashboard
              </router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link
                :to="`/course/${quiz?.courseId}`"
                class="text-decoration-none"
              >
                {{ course?.title }}
              </router-link>
            </li>
            <li class="breadcrumb-item active fw-bold">{{ quiz?.title }}</li>
          </ol>
        </nav>
      </div>
    </div>

    <div class="container" v-if="quiz">
      <!-- Quiz Header -->
      <div class="row mb-4">
        <div class="col-lg-8 mx-auto">
          <div class="card quiz-header-card shadow-lg reveal">
            <div class="card-body p-4">
              <div
                class="d-flex justify-content-between align-items-start flex-wrap gap-3"
              >
                <div>
                  <span class="badge quiz-badge mb-2">
                    <i class="bi bi-clipboard-check me-1"></i>
                    Quiz
                  </span>
                  <h1 class="h3 fw-bold mb-2 quiz-title">{{ quiz.title }}</h1>
                  <p class="text-muted mb-0">{{ quiz.description }}</p>
                </div>

                <!-- Timer -->
                <div
                  class="timer-container"
                  :class="{ 'timer-warning': timeRemaining < 60 }"
                >
                  <div class="timer-circle">
                    <svg viewBox="0 0 100 100" class="timer-svg">
                      <circle class="timer-bg" cx="50" cy="50" r="45" />
                      <circle
                        class="timer-progress"
                        cx="50"
                        cy="50"
                        r="45"
                        :style="{
                          strokeDashoffset:
                            283 - (283 * timeRemaining) / (quiz.timeLimit * 60),
                        }"
                      />
                    </svg>
                    <div class="timer-text">
                      <i class="bi bi-clock"></i>
                      <span class="timer-value">{{
                        formatTime(timeRemaining)
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="d-flex gap-4 mt-4 text-muted quiz-stats">
                <span class="stat-pill">
                  <i class="bi bi-question-circle me-2 text-primary"></i>
                  {{ quiz.questions.length }} questions
                </span>
                <span class="stat-pill">
                  <i class="bi bi-clock me-2 text-info"></i>
                  {{ quiz.timeLimit }} minutes
                </span>
                <span class="stat-pill">
                  <i class="bi bi-trophy me-2 text-warning"></i>
                  Pass: {{ quiz.passingScore }}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quiz Content -->
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <!-- Progress Bar -->
          <div class="progress-section mb-4 reveal">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="text-muted"
                >Question {{ currentQuestionIndex + 1 }} of
                {{ quiz.questions.length }}</span
              >
              <span class="badge bg-light text-dark"
                >{{
                  Math.round(
                    ((currentQuestionIndex + 1) / quiz.questions.length) * 100,
                  )
                }}%</span
              >
            </div>
            <div class="progress-luxury" style="height: 10px">
              <div
                class="progress-bar progress-animated"
                :style="{
                  width:
                    ((currentQuestionIndex + 1) / quiz.questions.length) * 100 +
                    '%',
                }"
              ></div>
            </div>
          </div>

          <!-- Question Card -->
          <div class="card question-card shadow-lg mb-4 reveal">
            <div class="card-body p-4 p-lg-5">
              <h4 class="fw-bold mb-4 question-text">
                <span class="question-number"
                  >Q{{ currentQuestionIndex + 1 }}</span
                >
                {{ currentQuestion.question }}
              </h4>

              <div class="options-list">
                <div
                  v-for="(option, index) in currentQuestion.options"
                  :key="index"
                  class="option-card card mb-3"
                  :class="{
                    selected: selectedAnswers[currentQuestionIndex] === index,
                    'correct-hover':
                      selectedAnswers[currentQuestionIndex] !== index,
                  }"
                  @click="selectAnswer(index)"
                >
                  <div class="card-body py-3">
                    <div class="d-flex align-items-center">
                      <span
                        class="option-letter"
                        :class="{
                          selected:
                            selectedAnswers[currentQuestionIndex] === index,
                        }"
                      >
                        {{ String.fromCharCode(65 + index) }}
                      </span>
                      <span class="option-text flex-grow-1">{{ option }}</span>
                      <div class="option-status">
                        <i
                          v-if="selectedAnswers[currentQuestionIndex] === index"
                          class="bi bi-check-circle-fill"
                        ></i>
                        <i v-else class="bi bi-circle"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="d-flex justify-content-between mb-4 reveal">
            <button
              class="btn btn-outline-secondary btn-lg rounded-pill px-4"
              :disabled="currentQuestionIndex === 0"
              @click="previousQuestion"
            >
              <i class="bi bi-arrow-left me-2"></i>
              Previous
            </button>

            <button
              v-if="currentQuestionIndex < quiz.questions.length - 1"
              class="btn btn-primary btn-lg rounded-pill px-4 btn-premium"
              :disabled="selectedAnswers[currentQuestionIndex] === -1"
              @click="nextQuestion"
            >
              Next
              <i class="bi bi-arrow-right ms-2"></i>
            </button>

            <button
              v-else
              class="btn btn-success btn-lg rounded-pill px-4 btn-submit"
              :disabled="selectedAnswers[currentQuestionIndex] === -1"
              @click="showSubmitModal = true"
            >
              <i class="bi bi-check-lg me-2"></i>
              Submit Quiz
            </button>
          </div>

          <!-- Question Navigator -->
          <div class="card question-navigator shadow reveal">
            <div class="card-header navigator-header">
              <h6 class="mb-0 d-flex align-items-center">
                <i class="bi bi-grid-3x3-gap text-primary me-2"></i>
                Question Navigator
              </h6>
            </div>
            <div class="card-body">
              <div class="d-flex flex-wrap gap-2 justify-content-center">
                <button
                  v-for="(_, index) in quiz.questions"
                  :key="index"
                  class="nav-btn"
                  :class="{
                    current: index === currentQuestionIndex,
                    answered:
                      selectedAnswers[index] !== -1 &&
                      index !== currentQuestionIndex,
                    unanswered:
                      selectedAnswers[index] === -1 &&
                      index !== currentQuestionIndex,
                  }"
                  @click="goToQuestion(index)"
                >
                  {{ index + 1 }}
                </button>
              </div>
              <div class="mt-4 d-flex justify-content-center gap-4 legend">
                <span class="legend-item">
                  <span class="legend-dot current"></span> Current
                </span>
                <span class="legend-item">
                  <span class="legend-dot answered"></span> Answered
                </span>
                <span class="legend-item">
                  <span class="legend-dot unanswered"></span> Unanswered
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Submit Confirmation Modal -->
    <Transition name="modal">
      <div
        v-if="showSubmitModal"
        class="modal-overlay"
        @click.self="showSubmitModal = false"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content modal-luxury">
            <div class="modal-header">
              <h5 class="modal-title fw-bold d-flex align-items-center">
                <i class="bi bi-exclamation-triangle text-warning me-2"></i>
                Submit Quiz?
              </h5>
              <button
                type="button"
                class="btn-close"
                @click="showSubmitModal = false"
              ></button>
            </div>
            <div class="modal-body">
              <p class="text-muted">
                You are about to submit your quiz. Please review your answers:
              </p>
              <div class="stats-grid">
                <div class="stat-box">
                  <span class="stat-label">Total</span>
                  <span class="stat-value">{{ quiz?.questions.length }}</span>
                </div>
                <div class="stat-box answered">
                  <span class="stat-label">Answered</span>
                  <span class="stat-value">{{ answeredCount }}</span>
                </div>
                <div class="stat-box unanswered">
                  <span class="stat-label">Unanswered</span>
                  <span class="stat-value">{{
                    quiz!.questions.length - answeredCount
                  }}</span>
                </div>
              </div>
              <div
                class="alert alert-info d-flex align-items-center mt-4 rounded-3"
              >
                <i class="bi bi-info-circle-fill me-3 fs-4"></i>
                <div>
                  You need <strong>{{ quiz?.passingScore }}%</strong> to pass
                  this quiz.
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-outline-secondary rounded-pill"
                @click="showSubmitModal = false"
              >
                Review Answers
              </button>
              <button
                type="button"
                class="btn btn-success rounded-pill btn-premium"
                @click="confirmSubmit"
              >
                <i class="bi bi-check-lg me-2"></i>
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCoursesStore } from "@/stores/courses";
import type { QuizResult } from "@/types";

const props = defineProps<{
  quizId: string;
}>();

const route = useRoute();
const router = useRouter();
const coursesStore = useCoursesStore();

const quizIdNum = computed(() => parseInt(props.quizId));
const quiz = computed(() => coursesStore.getQuizById(quizIdNum.value));
const course = computed(() =>
  quiz.value ? coursesStore.getCourseById(quiz.value.courseId) : null,
);

const currentQuestionIndex = ref(0);
const selectedAnswers = ref<number[]>([]);
const timeRemaining = ref(0);
const showSubmitModal = ref(false);
let timerInterval: number | null = null;

const currentQuestion = computed(
  () => quiz.value!.questions[currentQuestionIndex.value],
);

const answeredCount = computed(
  () => selectedAnswers.value.filter((a) => a !== -1).length,
);

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function selectAnswer(index: number) {
  selectedAnswers.value[currentQuestionIndex.value] = index;
}

function nextQuestion() {
  if (currentQuestionIndex.value < quiz.value!.questions.length - 1) {
    currentQuestionIndex.value++;
  }
}

function previousQuestion() {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--;
  }
}

function goToQuestion(index: number) {
  currentQuestionIndex.value = index;
}

function confirmSubmit() {
  showSubmitModal.value = false;

  if (timerInterval) {
    clearInterval(timerInterval);
  }

  let correctCount = 0;
  quiz.value!.questions.forEach((q, idx) => {
    if (selectedAnswers.value[idx] === q.correctAnswer) {
      correctCount++;
    }
  });

  const score = Math.round((correctCount / quiz.value!.questions.length) * 100);

  const result: QuizResult = {
    quizId: quizIdNum.value,
    score: score,
    totalQuestions: quiz.value!.questions.length,
    correctAnswers: correctCount,
    completedAt: new Date().toISOString(),
    answers: [...selectedAnswers.value],
  };

  coursesStore.saveQuizResult(result);

  router.push(`/quiz/${quizIdNum.value}/result`);
}

onMounted(() => {
  if (quiz.value) {
    timeRemaining.value = quiz.value.timeLimit * 60;
    selectedAnswers.value = new Array(quiz.value.questions.length).fill(-1);

    timerInterval = window.setInterval(() => {
      if (timeRemaining.value > 0) {
        timeRemaining.value--;
      } else {
        confirmSubmit();
      }
    }, 1000);
  }

  // Scroll reveal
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

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval);
  }
});
</script>

<style scoped>
/* Breadcrumb */
.breadcrumb-luxury {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

/* Quiz Header Card */
.quiz-header-card {
  border: none;
  border-radius: 24px;
  background: white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
}

.quiz-header-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #ffc107, #fd7e14, #ffc107);
  background-size: 200% 100%;
  animation: gradientMove 3s linear infinite;
}

@keyframes gradientMove {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 200% 50%;
  }
}

.quiz-badge {
  background: linear-gradient(135deg, #ffc107, #fd7e14);
  color: white;
  font-size: 0.8rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
}

.quiz-title {
  background: linear-gradient(135deg, #1a1a2e, #0f3460);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Timer */
.timer-container {
  position: relative;
}

.timer-container.timer-warning .timer-circle {
  animation: timerPulse 1s ease-in-out infinite;
}

@keyframes timerPulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.timer-circle {
  width: 100px;
  height: 100px;
  position: relative;
}

.timer-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.timer-bg {
  fill: none;
  stroke: #e9ecef;
  stroke-width: 6;
}

.timer-progress {
  fill: none;
  stroke: url(#timerGradient);
  stroke-width: 6;
  stroke-linecap: round;
  stroke-dasharray: 283;
  transition: stroke-dashoffset 1s linear;
}

.timer-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.timer-text i {
  display: block;
  font-size: 1.2rem;
  color: #dc3545;
  margin-bottom: 2px;
}

.timer-value {
  font-size: 1.1rem;
  font-weight: bold;
  color: #dc3545;
}

/* Quiz Stats */
.quiz-stats {
  flex-wrap: wrap;
}

.stat-pill {
  padding: 0.5rem 1rem;
  background: #f8f9fa;
  border-radius: 20px;
  font-size: 0.9rem;
}

/* Progress Section */
.progress-section {
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.progress-luxury {
  height: 10px;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
  overflow: hidden;
}

.progress-luxury .progress-bar {
  background: linear-gradient(90deg, #0d6efd, #0dcaf0, #20c997);
  background-size: 200% 100%;
  border-radius: 10px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Question Card */
.question-card {
  border: none;
  border-radius: 24px;
  background: white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
}

.question-text {
  line-height: 1.6;
}

.question-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  color: white;
  border-radius: 12px;
  font-size: 1rem;
  margin-right: 1rem;
}

/* Option Cards */
.option-card {
  border: 2px solid #e9ecef;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: white;
}

.option-card:hover:not(.selected) {
  border-color: #0d6efd;
  background: rgba(13, 110, 253, 0.02);
  transform: translateX(5px);
}

.option-card.selected {
  border-color: #0d6efd;
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  color: white;
  transform: scale(1.02);
  box-shadow: 0 10px 30px rgba(13, 110, 253, 0.3);
}

.option-letter {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(13, 110, 253, 0.1);
  color: #0d6efd;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 1rem;
  transition: all 0.3s ease;
}

.option-letter.selected {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.option-text {
  font-size: 1.05rem;
}

.option-status {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.8);
}

.option-card:not(.selected) .option-status {
  color: #dee2e6;
}

/* Question Navigator */
.question-navigator {
  border: none;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.navigator-header {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  padding: 1.25rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.nav-btn {
  width: 45px;
  height: 45px;
  border-radius: 12px;
  border: 2px solid #e9ecef;
  background: white;
  font-weight: bold;
  transition: all 0.3s ease;
}

.nav-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.nav-btn.current {
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  border-color: transparent;
  color: white;
  box-shadow: 0 5px 15px rgba(13, 110, 253, 0.3);
}

.nav-btn.answered {
  background: #20c997;
  border-color: transparent;
  color: white;
}

.nav-btn.unanswered {
  color: #6c757d;
}

.legend {
  font-size: 0.85rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 4px;
}

.legend-dot.current {
  background: linear-gradient(135deg, #0d6efd, #6610f2);
}

.legend-dot.answered {
  background: #20c997;
}

.legend-dot.unanswered {
  background: #e9ecef;
}

/* Buttons */
.btn-premium {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #0d6efd, #6610f2);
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
  box-shadow: 0 10px 25px rgba(13, 110, 253, 0.4);
}

.btn-submit {
  background: linear-gradient(135deg, #20c997, #0dcaf0);
  border: none;
  transition: all 0.3s ease;
}

.btn-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(32, 201, 151, 0.4);
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
}

.modal-luxury {
  border: none;
  border-radius: 24px;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

.modal-luxury .modal-header {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  padding: 1.5rem;
}

.modal-luxury .modal-body {
  padding: 1.5rem;
}

.modal-luxury .modal-footer {
  padding: 1.5rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1rem;
}

.stat-box {
  text-align: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 16px;
  transition: all 0.3s ease;
}

.stat-box:hover {
  transform: translateY(-3px);
}

.stat-box.answered {
  background: rgba(32, 201, 151, 0.1);
}

.stat-box.unanswered {
  background: rgba(220, 53, 69, 0.1);
}

.stat-label {
  display: block;
  font-size: 0.8rem;
  color: #6c757d;
  margin-bottom: 0.5rem;
}

.stat-value {
  display: block;
  font-size: 1.8rem;
  font-weight: bold;
  color: #212529;
}

.stat-box.answered .stat-value {
  color: #20c997;
}

.stat-box.unanswered .stat-value {
  color: #dc3545;
}

/* Modal Transition */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.95);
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

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
