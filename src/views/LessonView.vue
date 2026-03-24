<template>
  <div class="lesson-view">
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
                :to="`/course/${courseId}`"
                class="text-decoration-none"
              >
                {{ course?.title }}
              </router-link>
            </li>
            <li class="breadcrumb-item active fw-bold">{{ lesson?.title }}</li>
          </ol>
        </nav>
      </div>
    </div>

    <div class="container" v-if="lesson && course">
      <div class="row">
        <!-- Main Content -->
        <div class="col-lg-8">
          <div class="card lesson-card-main shadow-lg mb-4 reveal">
            <div class="card-body p-4 p-lg-5">
              <!-- Lesson Header -->
              <div
                class="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-3"
              >
                <div class="fade-in-up">
                  <span
                    class="badge lesson-type-main mb-3"
                    :class="{
                      'type-video': lesson.type === 'video',
                      'type-reading': lesson.type === 'reading',
                    }"
                  >
                    <i
                      :class="{
                        'bi bi-camera-video': lesson.type === 'video',
                        'bi bi-file-text': lesson.type === 'reading',
                      }"
                    ></i>
                    {{
                      lesson.type === "video"
                        ? "Video Lesson"
                        : "Reading Material"
                    }}
                  </span>
                  <h1 class="h2 fw-bold mb-2 lesson-title">
                    {{ lesson.title }}
                  </h1>
                  <div class="d-flex align-items-center text-muted">
                    <span class="me-4"
                      ><i class="bi bi-clock me-2 text-primary"></i>
                      {{ lesson.duration }}</span
                    >
                    <span
                      ><i class="bi bi-calendar me-2 text-primary"></i> Last
                      updated today</span
                    >
                  </div>
                </div>

                <button
                  class="btn btn-lg complete-btn rounded-pill"
                  :class="
                    lesson.isCompleted ? 'btn-success' : 'btn-outline-primary'
                  "
                  @click="toggleComplete"
                >
                  <i
                    :class="
                      lesson.isCompleted
                        ? 'bi bi-check-circle-fill'
                        : 'bi bi-circle'
                    "
                  ></i>
                  <span class="ms-2">{{
                    lesson.isCompleted ? "Completed" : "Mark Complete"
                  }}</span>
                </button>
              </div>

              <!-- Video Player -->
              <div
                v-if="lesson.type === 'video'"
                class="video-container mb-5 reveal"
              >
                <div class="ratio ratio-16x9 video-player rounded-4">
                  <div
                    class="d-flex flex-column align-items-center justify-content-center text-white"
                  >
                    <div class="play-button mb-4">
                      <i class="bi bi-play-fill"></i>
                    </div>
                    <h4 class="mb-2">Ready to Watch</h4>
                    <p class="text-white-50 mb-0">
                      Click to start the lesson video
                    </p>
                  </div>
                </div>
                <!-- Video Controls Preview -->
                <div
                  class="video-controls mt-3 d-flex align-items-center gap-3"
                >
                  <button class="btn btn-light rounded-circle">
                    <i class="bi bi-play-fill"></i>
                  </button>
                  <div class="flex-grow-1">
                    <div class="progress-luxury" style="height: 6px">
                      <div class="progress-bar" style="width: 0%"></div>
                    </div>
                  </div>
                  <span class="text-muted small"
                    >0:00 / {{ lesson.duration }}</span
                  >
                  <button class="btn btn-light rounded-circle">
                    <i class="bi bi-volume-up"></i>
                  </button>
                  <button class="btn btn-light rounded-circle">
                    <i class="bi bi-fullscreen"></i>
                  </button>
                </div>
              </div>

              <!-- Lesson Content -->
              <div class="lesson-content reveal">
                <h4 class="fw-bold mb-4 d-flex align-items-center">
                  <span class="icon-wrapper-sm me-3">
                    <i class="bi bi-lightbulb text-warning"></i>
                  </span>
                  Lesson Overview
                </h4>
                <p class="lead text-muted mb-4">{{ lesson.content }}</p>

                <!-- Key Concepts -->
                <div
                  class="concepts-card card mb-4 border-0 bg-light rounded-4"
                >
                  <div class="card-body p-4">
                    <h5 class="fw-bold mb-4">
                      <i class="bi bi-stars text-warning me-2"></i>
                      Key Concepts
                    </h5>
                    <div class="row g-3">
                      <div
                        v-for="(concept, idx) in keyConcepts"
                        :key="idx"
                        class="col-md-6"
                      >
                        <div
                          class="concept-item d-flex align-items-center p-3 rounded-3"
                        >
                          <div class="concept-icon me-3">
                            <i class="bi bi-check-circle-fill text-success"></i>
                          </div>
                          <span>{{ concept }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Detailed Content -->
                <div class="content-card card mb-4 border-0 rounded-4">
                  <div class="card-body p-4">
                    <h5 class="fw-bold mb-4">
                      <i class="bi bi-journal-text text-primary me-2"></i>
                      Detailed Content
                    </h5>
                    <p class="text-muted">{{ detailedContent }}</p>
                    <p class="text-muted">
                      In this lesson, we will explore the fundamental concepts
                      and practical applications. Make sure to take notes and
                      complete the exercises at the end of this section.
                    </p>

                    <div
                      class="alert alert-info d-flex align-items-start rounded-4 mt-4"
                    >
                      <i class="bi bi-info-circle-fill me-3 fs-4 text-info"></i>
                      <div>
                        <strong>Pro Tip:</strong> Practice is essential for
                        mastering this topic. Try to implement what you've
                        learned in a small project to reinforce your
                        understanding.
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Resources -->
                <div class="resources-section reveal">
                  <h4 class="fw-bold mb-4 d-flex align-items-center">
                    <span class="icon-wrapper-sm me-3">
                      <i class="bi bi-folder text-primary"></i>
                    </span>
                    Additional Resources
                  </h4>
                  <div class="row g-3">
                    <div class="col-md-4">
                      <a
                        href="#"
                        class="resource-card card h-100 text-decoration-none border-0 rounded-4"
                      >
                        <div class="card-body text-center p-4">
                          <div class="resource-icon pdf mb-3">
                            <i class="bi bi-file-pdf"></i>
                          </div>
                          <h6 class="fw-bold mb-1">Lesson Slides</h6>
                          <small class="text-muted">PDF Download</small>
                        </div>
                      </a>
                    </div>
                    <div class="col-md-4">
                      <a
                        href="#"
                        class="resource-card card h-100 text-decoration-none border-0 rounded-4"
                      >
                        <div class="card-body text-center p-4">
                          <div class="resource-icon code mb-3">
                            <i class="bi bi-code-square"></i>
                          </div>
                          <h6 class="fw-bold mb-1">Source Code</h6>
                          <small class="text-muted">Example Files</small>
                        </div>
                      </a>
                    </div>
                    <div class="col-md-4">
                      <a
                        href="#"
                        class="resource-card card h-100 text-decoration-none border-0 rounded-4"
                      >
                        <div class="card-body text-center p-4">
                          <div class="resource-icon link mb-3">
                            <i class="bi bi-link-45deg"></i>
                          </div>
                          <h6 class="fw-bold mb-1">External Links</h6>
                          <small class="text-muted">References</small>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="d-flex justify-content-between mb-5 reveal">
            <button
              v-if="previousLesson"
              class="btn btn-outline-primary btn-lg rounded-pill px-4"
              @click="goToLesson(previousLesson.id)"
            >
              <i class="bi bi-arrow-left me-2"></i>
              <small class="d-block text-muted">Previous</small>
              <span class="fw-bold">{{ previousLesson.title }}</span>
            </button>
            <div v-else></div>

            <button
              v-if="nextLesson"
              class="btn btn-primary btn-lg rounded-pill px-4 btn-premium"
              @click="goToLesson(nextLesson.id)"
            >
              <small class="d-block text-white-75">Next</small>
              <span class="fw-bold">{{ nextLesson.title }}</span>
              <i class="bi bi-arrow-right ms-2"></i>
            </button>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="col-lg-4">
          <!-- Course Progress -->
          <div class="card sidebar-card mb-4 reveal">
            <div class="card-header sidebar-header">
              <h6 class="mb-0 fw-bold d-flex align-items-center">
                <i class="bi bi-speedometer2 text-primary me-2"></i>
                Course Progress
              </h6>
            </div>
            <div class="card-body">
              <div class="progress-luxury mb-3" style="height: 12px">
                <div
                  class="progress-bar progress-animated"
                  :style="{ width: course.progress + '%' }"
                ></div>
              </div>
              <div class="d-flex justify-content-between text-muted small mb-3">
                <span class="fw-semibold">{{ course.progress }}% complete</span>
                <span
                  >{{ course.completedLessons }}/{{ course.totalLessons }}</span
                >
              </div>

              <!-- Progress Ring -->
              <div class="progress-ring text-center mt-4">
                <svg viewBox="0 0 100 100" class="ring-svg">
                  <circle class="ring-bg" cx="50" cy="50" r="45" />
                  <circle
                    class="ring-progress"
                    cx="50"
                    cy="50"
                    r="45"
                    :style="{
                      strokeDashoffset: 283 - (283 * course.progress) / 100,
                    }"
                  />
                </svg>
                <div class="ring-text">
                  <span class="ring-percentage">{{ course.progress }}%</span>
                  <small>Complete</small>
                </div>
              </div>
            </div>
          </div>

          <!-- Lesson List -->
          <div class="card sidebar-card reveal">
            <div class="card-header sidebar-header">
              <h6 class="mb-0 fw-bold d-flex align-items-center">
                <i class="bi bi-list-ul text-primary me-2"></i>
                All Lessons
              </h6>
            </div>
            <div
              class="list-group list-group-flush lesson-list"
              style="max-height: 500px; overflow-y: auto"
            >
              <button
                v-for="(l, idx) in allLessons"
                :key="l.id"
                class="list-group-item list-group-item-action lesson-list-item d-flex align-items-center"
                :class="{ active: l.id === lesson.id }"
                @click="goToLesson(l.id)"
              >
                <div
                  class="lesson-status-icon me-3"
                  :class="l.isCompleted ? 'completed' : 'pending'"
                >
                  <i
                    :class="l.isCompleted ? 'bi bi-check-lg' : 'bi bi-circle'"
                  ></i>
                </div>
                <div class="flex-grow-1 text-start">
                  <small class="lesson-number">Lesson {{ idx + 1 }}</small>
                  <div class="lesson-name text-truncate">{{ l.title }}</div>
                </div>
                <i
                  v-if="l.isCompleted"
                  class="bi bi-check-circle-fill text-success ms-2"
                ></i>
              </button>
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

const props = defineProps<{
  courseId: string;
  lessonId: string;
}>();

const route = useRoute();
const router = useRouter();
const coursesStore = useCoursesStore();

const courseIdNum = computed(() => parseInt(props.courseId));
const lessonIdNum = computed(() => parseInt(props.lessonId));

const course = computed(() => coursesStore.getCourseById(courseIdNum.value));
const lesson = computed(() =>
  coursesStore
    .getLessonsByCourseId(courseIdNum.value)
    .find((l) => l.id === lessonIdNum.value),
);
const allLessons = computed(() =>
  coursesStore.getLessonsByCourseId(courseIdNum.value),
);

const currentIndex = computed(() =>
  allLessons.value.findIndex((l) => l.id === lessonIdNum.value),
);

const previousLesson = computed(() =>
  currentIndex.value > 0 ? allLessons.value[currentIndex.value - 1] : null,
);

const nextLesson = computed(() =>
  currentIndex.value < allLessons.value.length - 1
    ? allLessons.value[currentIndex.value + 1]
    : null,
);

const keyConcepts = computed(() => [
  `Understanding ${lesson.value?.title} fundamentals`,
  `Practical applications of ${lesson.value?.title}`,
  `Best practices and common patterns`,
  `Real-world examples and case studies`,
  `Hands-on exercises and projects`,
  `Advanced techniques and tips`,
]);

const detailedContent = computed(
  () =>
    `This comprehensive lesson on ${lesson.value?.title} covers all the essential concepts you need to know. ` +
    `We'll start with the basics and gradually move to more advanced topics. ` +
    `By the end of this lesson, you'll have a solid understanding of ${lesson.value?.title} and be able to apply it in your own projects.`,
);

function toggleComplete() {
  if (lesson.value) {
    coursesStore.toggleLessonComplete(lesson.value.id);
  }
}

function goToLesson(lessonId: number) {
  router.push(`/course/${courseIdNum.value}/lesson/${lessonId}`);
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
/* Breadcrumb Luxury */
.breadcrumb-luxury {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.breadcrumb-item a {
  color: #6c757d;
  transition: color 0.3s ease;
}

.breadcrumb-item a:hover {
  color: #0d6efd;
}

.breadcrumb-item.active {
  color: #0d6efd;
}

/* Lesson Card Main */
.lesson-card-main {
  border: none;
  border-radius: 24px;
  background: white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
}

.lesson-title {
  background: linear-gradient(135deg, #1a1a2e, #0f3460);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.lesson-type-main {
  font-size: 0.8rem;
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.type-video {
  background: linear-gradient(135deg, #0dcaf0, #0d6efd);
  color: white;
}

.type-reading {
  background: linear-gradient(135deg, #6c757d, #495057);
  color: white;
}

.complete-btn {
  transition: all 0.3s ease;
}

.complete-btn:hover {
  transform: scale(1.05);
}

/* Video Container */
.video-container {
  border-radius: 20px;
  overflow: hidden;
}

.video-player {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  min-height: 400px;
}

.play-button {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 40px rgba(13, 110, 253, 0.4);
}

.play-button:hover {
  transform: scale(1.1);
  box-shadow: 0 15px 50px rgba(13, 110, 253, 0.5);
}

.play-button i {
  margin-left: 8px;
}

.video-controls {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 12px;
}

/* Icon Wrapper */
.icon-wrapper-sm {
  width: 40px;
  height: 40px;
  background: linear-gradient(
    135deg,
    rgba(13, 110, 253, 0.1),
    rgba(13, 202, 240, 0.1)
  );
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
}

/* Concepts Card */
.concepts-card {
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
}

.concept-item {
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.concept-item:hover {
  transform: translateX(5px);
  border-color: rgba(13, 110, 253, 0.2);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.concept-icon {
  width: 32px;
  height: 32px;
  background: rgba(32, 201, 151, 0.1);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Content Card */
.content-card {
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

/* Resource Cards */
.resource-card {
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.resource-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  border-color: rgba(13, 110, 253, 0.2);
}

.resource-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin: 0 auto;
  transition: all 0.3s ease;
}

.resource-icon.pdf {
  background: linear-gradient(135deg, #dc3545, #c82333);
  color: white;
}

.resource-icon.code {
  background: linear-gradient(135deg, #0d6efd, #6610f2);
  color: white;
}

.resource-icon.link {
  background: linear-gradient(135deg, #20c997, #0dcaf0);
  color: white;
}

.resource-card:hover .resource-icon {
  transform: scale(1.1) rotate(5deg);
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

/* Progress Bar */
.progress-luxury {
  height: 12px;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
  overflow: hidden;
}

.progress-luxury .progress-bar {
  background: linear-gradient(90deg, #0d6efd, #0dcaf0, #20c997);
  background-size: 200% 100%;
  border-radius: 10px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Progress Ring */
.progress-ring {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 0 auto;
}

.ring-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-bg {
  fill: none;
  stroke: #e9ecef;
  stroke-width: 8;
}

.ring-progress {
  fill: none;
  stroke: url(#gradient);
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 283;
  transition: stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.ring-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.ring-percentage {
  display: block;
  font-size: 2rem;
  font-weight: bold;
  color: #0d6efd;
}

/* Lesson List */
.lesson-list-item {
  padding: 1rem 1.25rem;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.lesson-list-item:hover {
  background: #f8f9fa;
  padding-left: 1.5rem;
}

.lesson-list-item.active {
  background: linear-gradient(
    135deg,
    rgba(13, 110, 253, 0.1),
    rgba(13, 202, 240, 0.1)
  );
  border-left: 4px solid #0d6efd;
}

.lesson-status-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

.lesson-status-icon.completed {
  background: linear-gradient(135deg, #20c997, #0dcaf0);
  color: white;
}

.lesson-status-icon.pending {
  background: #e9ecef;
  color: #6c757d;
}

.lesson-number {
  font-size: 0.7rem;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.lesson-name {
  font-weight: 500;
  color: #212529;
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
  box-shadow: 0 15px 30px rgba(13, 110, 253, 0.4);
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
