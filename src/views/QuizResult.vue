<template>
  <div class="quiz-result">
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
            <li class="breadcrumb-item active fw-bold">Quiz Results</li>
          </ol>
        </nav>
      </div>
    </div>

    <div class="container" v-if="result && quiz">
      <!-- Result Header -->
      <div class="row mb-5">
        <div class="col-lg-8 mx-auto">
          <div class="card result-card shadow-lg text-center reveal">
            <div
              class="result-glow"
              :class="passed ? 'success' : 'warning'"
            ></div>
            <div class="card-body p-5 position-relative">
              <!-- Result Icon -->
              <div
                class="result-icon mb-4"
                :class="passed ? 'success' : 'warning'"
              >
                <i
                  :class="
                    passed ? 'bi bi-trophy-fill' : 'bi bi-emoji-neutral-fill'
                  "
                ></i>
                <div class="icon-sparkles" v-if="passed">
                  <span v-for="n in 6" :key="n" :class="`sparkle-${n}`"
                    >✨</span
                  >
                </div>
              </div>

              <h1 class="h2 fw-bold mb-2 result-title">
                {{ passed ? "Congratulations!" : "Keep Practicing!" }}
              </h1>
              <p class="text-muted mb-4 result-message">
                {{
                  passed
                    ? "You have successfully passed the quiz. Great job!"
                    : "You did not meet the passing score this time. Review and try again!"
                }}
              </p>

              <!-- Score Circle -->
              <div class="score-section mb-4">
                <div
                  class="score-circle"
                  :class="passed ? 'success' : 'warning'"
                >
                  <svg viewBox="0 0 100 100" class="score-svg">
                    <circle class="score-bg" cx="50" cy="50" r="45" />
                    <circle
                      class="score-progress"
                      cx="50"
                      cy="50"
                      r="45"
                      :style="{
                        strokeDashoffset: 283 - (283 * result.score) / 100,
                      }"
                    />
                  </svg>
                  <div class="score-content">
                    <span class="score-value">{{ result.score }}%</span>
                    <small class="score-label">Score</small>
                  </div>
                </div>
              </div>

              <!-- Stats Row -->
              <div class="row justify-content-center mb-5 g-3">
                <div class="col-4 col-md-3">
                  <div class="stat-card correct">
                    <div class="stat-icon"><i class="bi bi-check-lg"></i></div>
                    <div class="stat-number">{{ result.correctAnswers }}</div>
                    <small>Correct</small>
                  </div>
                </div>
                <div class="col-4 col-md-3">
                  <div class="stat-card incorrect">
                    <div class="stat-icon"><i class="bi bi-x-lg"></i></div>
                    <div class="stat-number">
                      {{ result.totalQuestions - result.correctAnswers }}
                    </div>
                    <small>Incorrect</small>
                  </div>
                </div>
                <div class="col-4 col-md-3">
                  <div class="stat-card total">
                    <div class="stat-icon"><i class="bi bi-list-ol"></i></div>
                    <div class="stat-number">{{ result.totalQuestions }}</div>
                    <small>Total</small>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="d-flex justify-content-center gap-3 flex-wrap">
                <router-link
                  :to="`/course/${quiz.courseId}`"
                  class="btn btn-outline-primary btn-lg rounded-pill px-4"
                >
                  <i class="bi bi-arrow-left me-2"></i>
                  Back to Course
                </router-link>
                <button
                  v-if="!passed"
                  class="btn btn-primary btn-lg rounded-pill px-4 btn-premium"
                  @click="retakeQuiz"
                >
                  <i class="bi bi-arrow-repeat me-2"></i>
                  Retake Quiz
                </button>
                <router-link
                  v-else
                  to="/"
                  class="btn btn-success btn-lg rounded-pill px-4"
                >
                  <i class="bi bi-house me-2"></i>
                  Go to Dashboard
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Answer Review -->
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <h3 class="h4 mb-4 review-title">
            <span class="icon-wrapper me-3">
              <i class="bi bi-list-check text-primary"></i>
            </span>
            Answer Review
          </h3>

          <div
            v-for="(question, index) in quiz.questions"
            :key="question.id"
            class="card review-card mb-4 reveal"
            :class="
              result.answers[index] === question.correctAnswer
                ? 'correct'
                : 'incorrect'
            "
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="review-indicator"></div>
            <div class="card-body p-4">
              <!-- Question Header -->
              <div class="d-flex align-items-start mb-4">
                <span
                  class="status-badge me-3"
                  :class="
                    result.answers[index] === question.correctAnswer
                      ? 'correct'
                      : 'incorrect'
                  "
                >
                  <i
                    :class="
                      result.answers[index] === question.correctAnswer
                        ? 'bi bi-check-lg'
                        : 'bi bi-x-lg'
                    "
                  ></i>
                </span>
                <h5 class="fw-bold mb-0 question-title">
                  {{ index + 1 }}. {{ question.question }}
                </h5>
              </div>

              <!-- Options -->
              <div class="options-review mb-4">
                <div
                  v-for="(option, optIndex) in question.options"
                  :key="optIndex"
                  class="option-review"
                  :class="{
                    'correct-answer': optIndex === question.correctAnswer,
                    'wrong-answer':
                      optIndex === result.answers[index] &&
                      optIndex !== question.correctAnswer,
                  }"
                >
                  <span class="option-letter-sm">{{
                    String.fromCharCode(65 + optIndex)
                  }}</span>
                  <span class="option-text">{{ option }}</span>
                  <i
                    v-if="optIndex === question.correctAnswer"
                    class="bi bi-check-circle-fill ms-auto correct-icon"
                  ></i>
                  <i
                    v-else-if="optIndex === result.answers[index]"
                    class="bi bi-x-circle-fill ms-auto wrong-icon"
                  ></i>
                </div>
              </div>

              <!-- Explanation -->
              <div class="explanation-box">
                <div class="d-flex align-items-start">
                  <i class="bi bi-lightbulb-fill me-3 fs-4 text-warning"></i>
                  <div>
                    <strong class="d-block mb-1">Explanation:</strong>
                    <span class="text-muted">{{ question.explanation }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- No Result State -->
    <div class="container" v-else>
      <div class="row">
        <div class="col-lg-8 mx-auto text-center py-5">
          <div class="empty-state">
            <i class="bi bi-inbox fs-1 text-muted mb-3 d-block"></i>
            <h3 class="h4 mb-2">No Results Found</h3>
            <p class="text-muted mb-4">You haven't taken this quiz yet.</p>
            <router-link
              :to="`/quiz/${quizId}`"
              class="btn btn-primary btn-lg rounded-pill btn-premium"
            >
              <i class="bi bi-pencil me-2"></i>
              Take Quiz
            </router-link>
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

const result = computed(() =>
  coursesStore.quizResults.find((r) => r.quizId === quizIdNum.value),
);

const passed = computed(() =>
  result.value ? result.value.score >= (quiz.value?.passingScore || 70) : false,
);

function retakeQuiz() {
  // Remove the old result
  const index = coursesStore.quizResults.findIndex(
    (r) => r.quizId === quizIdNum.value,
  );
  if (index > -1) {
    coursesStore.quizResults.splice(index, 1);
  }
  router.push(`/quiz/${quizIdNum.value}`);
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
/* Breadcrumb */
.breadcrumb-luxury {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

/* Result Card */
.result-card {
  border: none;
  border-radius: 32px;
  background: white;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.12);
  position: relative;
  overflow: hidden;
}

.result-glow {
  position: absolute;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  width: 400px;
  height: 400px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: glowPulse 3s ease-in-out infinite;
}

.result-glow.success {
  background: radial-gradient(circle, #20c997, transparent);
}

.result-glow.warning {
  background: radial-gradient(circle, #ffc107, transparent);
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0.2;
    transform: translateX(-50%) scale(1);
  }
  50% {
    opacity: 0.4;
    transform: translateX(-50%) scale(1.1);
  }
}

/* Result Icon */
.result-icon {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  margin: 0 auto;
  position: relative;
  animation: iconPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes iconPop {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.result-icon.success {
  background: linear-gradient(135deg, #20c997, #0dcaf0);
  color: white;
  box-shadow: 0 15px 40px rgba(32, 201, 151, 0.4);
}

.result-icon.warning {
  background: linear-gradient(135deg, #ffc107, #fd7e14);
  color: white;
  box-shadow: 0 15px 40px rgba(255, 193, 7, 0.4);
}

/* Sparkles for success */
.icon-sparkles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.icon-sparkles span {
  position: absolute;
  font-size: 1.5rem;
  animation: sparkle 1.5s ease-in-out infinite;
}

.sparkle-1 {
  top: -10px;
  left: 10px;
  animation-delay: 0s;
}
.sparkle-2 {
  top: 10px;
  right: 0;
  animation-delay: 0.2s;
}
.sparkle-3 {
  bottom: 10px;
  left: 0;
  animation-delay: 0.4s;
}
.sparkle-4 {
  bottom: -5px;
  right: 10px;
  animation-delay: 0.6s;
}
.sparkle-5 {
  top: 50%;
  left: -15px;
  animation-delay: 0.8s;
}
.sparkle-6 {
  top: 50%;
  right: -15px;
  animation-delay: 1s;
}

@keyframes sparkle {
  0%,
  100% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

/* Result Title */
.result-title {
  background: linear-gradient(135deg, #1a1a2e, #0f3460);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Score Circle */
.score-section {
  display: flex;
  justify-content: center;
}

.score-circle {
  width: 180px;
  height: 180px;
  position: relative;
  animation: scoreSlide 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both;
}

@keyframes scoreSlide {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.score-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.score-bg {
  fill: none;
  stroke: #e9ecef;
  stroke-width: 8;
}

.score-progress {
  fill: none;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 283;
  transition: stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.score-circle.success .score-progress {
  stroke: url(#successGradient);
}

.score-circle.warning .score-progress {
  stroke: url(#warningGradient);
}

.score-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.score-value {
  display: block;
  font-size: 3rem;
  font-weight: bold;
  color: #212529;
  line-height: 1;
}

.score-label {
  font-size: 1rem;
  color: #6c757d;
}

/* Stat Cards */
.stat-card {
  padding: 1.5rem 1rem;
  border-radius: 20px;
  text-align: center;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-card.correct {
  background: linear-gradient(
    135deg,
    rgba(32, 201, 151, 0.1),
    rgba(13, 202, 240, 0.1)
  );
}

.stat-card.incorrect {
  background: linear-gradient(
    135deg,
    rgba(220, 53, 69, 0.1),
    rgba(253, 126, 20, 0.1)
  );
}

.stat-card.total {
  background: linear-gradient(
    135deg,
    rgba(13, 110, 253, 0.1),
    rgba(102, 16, 242, 0.1)
  );
}

.stat-icon {
  width: 45px;
  height: 45px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  margin: 0 auto 0.75rem;
}

.stat-card.correct .stat-icon {
  background: linear-gradient(135deg, #20c997, #0dcaf0);
  color: white;
}

.stat-card.incorrect .stat-icon {
  background: linear-gradient(135deg, #dc3545, #fd7e14);
  color: white;
}

.stat-card.total .stat-icon {
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  color: white;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #212529;
  line-height: 1;
  margin-bottom: 0.25rem;
}

/* Button Premium */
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

/* Review Title */
.review-title {
  display: flex;
  align-items: center;
}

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

/* Review Cards */
.review-card {
  border: none;
  border-radius: 20px;
  background: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.review-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
}

.review-indicator {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 5px;
}

.review-card.correct .review-indicator {
  background: linear-gradient(to bottom, #20c997, #0dcaf0);
}

.review-card.incorrect .review-indicator {
  background: linear-gradient(to bottom, #dc3545, #fd7e14);
}

.status-badge {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.status-badge.correct {
  background: linear-gradient(135deg, #20c997, #0dcaf0);
  color: white;
}

.status-badge.incorrect {
  background: linear-gradient(135deg, #dc3545, #fd7e14);
  color: white;
}

.question-title {
  line-height: 1.5;
}

/* Options Review */
.options-review {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.option-review {
  display: flex;
  align-items: center;
  padding: 1rem 1.25rem;
  background: #f8f9fa;
  border-radius: 12px;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.option-review.correct-answer {
  background: rgba(32, 201, 151, 0.1);
  border-color: #20c997;
}

.option-review.wrong-answer {
  background: rgba(220, 53, 69, 0.1);
  border-color: #dc3545;
}

.option-letter-sm {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 1rem;
  color: #6c757d;
}

.option-review.correct-answer .option-letter-sm {
  background: #20c997;
  color: white;
}

.option-review.wrong-answer .option-letter-sm {
  background: #dc3545;
  color: white;
}

.option-text {
  flex-grow: 1;
}

.correct-icon {
  color: #20c997;
  font-size: 1.3rem;
}

.wrong-icon {
  color: #dc3545;
  font-size: 1.3rem;
}

/* Explanation Box */
.explanation-box {
  background: linear-gradient(135deg, #fff9e6, #fff5d6);
  border-radius: 16px;
  padding: 1.25rem;
  border-left: 4px solid #ffc107;
}

/* Empty State */
.empty-state {
  padding: 3rem;
}

.empty-state i {
  font-size: 5rem;
  opacity: 0.5;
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
