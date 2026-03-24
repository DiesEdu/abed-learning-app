<template>
  <div class="dashboard">
    <!-- Animated Hero Section -->
    <div class="hero-section py-5 mb-4 position-relative overflow-hidden">
      <!-- Animated Background -->
      <div class="hero-bg"></div>
      <div class="particles">
        <div
          v-for="n in 20"
          :key="n"
          class="particle"
          :style="particleStyle(n)"
        ></div>
      </div>

      <div class="container position-relative z-1">
        <div class="row align-items-center">
          <div class="col-md-8 fade-in-up">
            <h1 class="display-4 fw-bold mb-3 hero-title">
              <i class="bi bi-emoji-smile me-2 floating"></i>
              <span class="gradient-text">Welcome back, Student!</span>
            </h1>
            <p class="lead mb-0 text-white-75">
              Continue your learning journey. You have
              <span class="badge badge-premium fs-6">{{
                inProgressCourses.length
              }}</span>
              courses in progress.
            </p>
          </div>
          <div
            class="col-md-4 text-md-end mt-4 mt-md-0 fade-in-up fade-in-up-delay-1"
          >
            <div class="stats-glass glass rounded-4 p-4">
              <div class="row text-center">
                <div class="col-4">
                  <div class="stat-icon mb-2">
                    <i class="bi bi-collection-play fs-2 text-info"></i>
                  </div>
                  <div class="stat-value counter-animate">
                    {{ courses.length }}
                  </div>
                  <small class="text-white-75">Courses</small>
                </div>
                <div class="col-4">
                  <div class="stat-icon mb-2">
                    <i class="bi bi-trophy fs-2 text-warning"></i>
                  </div>
                  <div class="stat-value counter-animate">
                    {{ completedCourses.length }}
                  </div>
                  <small class="text-white-75">Completed</small>
                </div>
                <div class="col-4">
                  <div class="stat-icon mb-2">
                    <i class="bi bi-graph-up-arrow fs-2 text-success"></i>
                  </div>
                  <div class="stat-value counter-animate">
                    {{ overallProgress }}%
                  </div>
                  <small class="text-white-75">Progress</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <!-- In Progress Section -->
      <section class="mb-5 reveal" v-if="inProgressCourses.length > 0">
        <h2 class="h3 mb-4 d-flex align-items-center section-title">
          <span class="icon-wrapper me-3">
            <i class="bi bi-arrow-repeat text-primary icon-pulse"></i>
          </span>
          Continue Learning
          <span class="ms-3 badge badge-premium">{{
            inProgressCourses.length
          }}</span>
        </h2>
        <div class="row g-4">
          <div
            v-for="(course, index) in inProgressCourses"
            :key="course.id"
            class="col-md-6 col-lg-4"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div
              class="card h-100 shadow-lg course-card-luxury position-relative overflow-hidden"
            >
              <!-- Gradient Overlay -->
              <div class="card-gradient"></div>

              <div class="position-relative">
                <img
                  :src="course.image"
                  class="card-img-top course-image"
                  :alt="course.title"
                />
                <div class="image-overlay"></div>
                <span
                  class="badge badge-premium position-absolute top-0 end-0 m-3"
                >
                  {{ course.category }}
                </span>
              </div>

              <div class="card-body position-relative">
                <h5 class="card-title fw-bold mb-2">{{ course.title }}</h5>
                <p class="card-text text-muted small mb-3">
                  {{ course.description }}
                </p>

                <div class="progress-luxury mb-2">
                  <div
                    class="progress-bar progress-animated"
                    :style="{ width: course.progress + '%' }"
                  ></div>
                </div>
                <div class="d-flex justify-content-between text-muted small">
                  <span class="fw-semibold"
                    >{{ course.progress }}% complete</span
                  >
                  <span
                    >{{ course.completedLessons }}/{{
                      course.totalLessons
                    }}
                    lessons</span
                  >
                </div>
              </div>

              <div class="card-footer bg-transparent border-0 pb-4 px-4">
                <router-link
                  :to="`/course/${course.id}`"
                  class="btn btn-primary w-100 btn-premium rounded-pill"
                >
                  <i class="bi bi-play-fill me-2"></i>
                  Continue Learning
                  <i class="bi bi-arrow-right ms-2"></i>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- All Courses Section -->
      <section class="mb-5 reveal">
        <h2 class="h3 mb-4 d-flex align-items-center section-title">
          <span class="icon-wrapper me-3">
            <i class="bi bi-collection text-primary"></i>
          </span>
          All Courses
        </h2>
        <div class="row g-4">
          <div
            v-for="(course, index) in courses"
            :key="course.id"
            class="col-md-6 col-lg-3"
            :style="{ animationDelay: `${index * 50}ms` }"
          >
            <div
              class="card h-100 shadow course-card-mini position-relative overflow-hidden"
            >
              <div class="position-relative">
                <img
                  :src="course.image"
                  class="card-img-top course-image-mini"
                  :alt="course.title"
                />
                <div class="image-overlay-mini"></div>
                <span
                  class="badge position-absolute top-0 end-0 m-2"
                  :class="
                    course.progress === 100 ? 'bg-success' : 'badge-premium'
                  "
                >
                  {{ course.progress === 100 ? "Completed" : course.category }}
                </span>

                <!-- Completion Badge -->
                <div v-if="course.progress === 100" class="completion-badge">
                  <i class="bi bi-check-circle-fill"></i>
                </div>
              </div>

              <div class="card-body">
                <h6 class="card-title fw-bold mb-2">{{ course.title }}</h6>

                <div class="progress-luxury mb-2" style="height: 6px">
                  <div
                    class="progress-bar"
                    :class="course.progress === 100 ? 'bg-success' : ''"
                    :style="{ width: course.progress + '%' }"
                  ></div>
                </div>
                <div class="d-flex justify-content-between text-muted small">
                  <span class="fw-semibold">{{ course.progress }}%</span>
                  <span
                    >{{ course.completedLessons }}/{{
                      course.totalLessons
                    }}</span
                  >
                </div>
              </div>

              <div class="card-footer bg-transparent border-0 pb-3">
                <router-link
                  :to="`/course/${course.id}`"
                  class="btn btn-outline-primary btn-sm w-100 rounded-pill hover-lift"
                >
                  <i class="bi bi-eye me-1"></i>
                  {{ course.progress === 100 ? "Review" : "View Course" }}
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Completed Courses Section -->
      <section class="mb-5 reveal" v-if="completedCourses.length > 0">
        <h2 class="h3 mb-4 d-flex align-items-center section-title">
          <span class="icon-wrapper me-3">
            <i class="bi bi-trophy-fill text-warning"></i>
          </span>
          Completed Courses
          <span class="ms-3 badge bg-success">{{
            completedCourses.length
          }}</span>
        </h2>
        <div class="row g-4">
          <div
            v-for="(course, index) in completedCourses"
            :key="course.id"
            class="col-md-6 col-lg-3"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div
              class="card h-100 shadow border-success course-card-completed position-relative overflow-hidden"
            >
              <div class="success-glow"></div>

              <div class="position-relative">
                <img
                  :src="course.image"
                  class="card-img-top course-image-mini"
                  :alt="course.title"
                />
                <div class="completion-overlay">
                  <i class="bi bi-award-fill"></i>
                </div>
              </div>

              <div class="card-body text-center">
                <h6 class="card-title fw-bold">{{ course.title }}</h6>
                <div
                  class="d-flex align-items-center justify-content-center text-success mt-2"
                >
                  <i class="bi bi-award me-2 fs-5"></i>
                  <span class="fw-bold">Certificate Earned</span>
                </div>
              </div>

              <div class="card-footer bg-transparent border-0 pb-3">
                <router-link
                  :to="`/course/${course.id}`"
                  class="btn btn-outline-success btn-sm w-100 rounded-pill"
                >
                  <i class="bi bi-arrow-repeat me-1"></i>
                  Review
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useCoursesStore } from "@/stores/courses";

const coursesStore = useCoursesStore();
const courses = computed(() => coursesStore.courses);

const inProgressCourses = computed(() =>
  courses.value.filter((c) => c.progress > 0 && c.progress < 100),
);

const completedCourses = computed(() =>
  courses.value.filter((c) => c.progress === 100),
);

const overallProgress = computed(() => {
  if (courses.value.length === 0) return 0;
  const total = courses.value.reduce((sum, c) => sum + c.progress, 0);
  return Math.round(total / courses.value.length);
});

const particleStyle = (n: number) => ({
  left: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 15}s`,
  animationDuration: `${10 + Math.random() * 10}s`,
});

// Scroll reveal animation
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
/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, #0d6efd 0%, #6610f2 50%, #0dcaf0 100%);
  position: relative;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(
      circle at 20% 80%,
      rgba(13, 202, 240, 0.3) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 20%,
      rgba(102, 16, 242, 0.3) 0%,
      transparent 50%
    );
  animation: bgPulse 8s ease-in-out infinite;
}

@keyframes bgPulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  animation: particleFloat linear infinite;
}

@keyframes particleFloat {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(-100vh) rotate(720deg);
    opacity: 0;
  }
}

.hero-title {
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
}

.text-white-75 {
  color: rgba(255, 255, 255, 0.75);
}

/* Stats Glass */
.stats-glass {
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: white;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.stat-icon {
  animation: iconFloat 3s ease-in-out infinite;
}

@keyframes iconFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

/* Section Title */
.section-title {
  position: relative;
  padding-bottom: 0.5rem;
}

.section-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #0d6efd, #0dcaf0);
  border-radius: 3px;
}

.icon-wrapper {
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
}

/* Course Cards */
.course-card-luxury {
  border-radius: 20px;
  border: none;
  background: white;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.course-card-luxury:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow:
    0 25px 50px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(13, 110, 253, 0.1);
}

.card-gradient {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #0d6efd, #0dcaf0, #20c997);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.course-card-luxury:hover .card-gradient {
  opacity: 1;
}

.course-image {
  height: 200px;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.course-card-luxury:hover .course-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.3));
  pointer-events: none;
}

/* Mini Course Cards */
.course-card-mini {
  border-radius: 16px;
  border: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.course-card-mini:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.course-image-mini {
  height: 140px;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.course-card-mini:hover .course-image-mini {
  transform: scale(1.08);
}

.image-overlay-mini {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.1), transparent);
}

.completion-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 3rem;
  color: #20c997;
  filter: drop-shadow(0 4px 10px rgba(32, 201, 151, 0.4));
  animation: badgePop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes badgePop {
  0% {
    transform: translate(-50%, -50%) scale(0);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
}

/* Completed Cards */
.course-card-completed {
  border-radius: 16px;
  border-width: 2px;
  position: relative;
}

.success-glow {
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(45deg, #20c997, #0dcaf0, #20c997);
  border-radius: 18px;
  z-index: -1;
  opacity: 0.5;
  filter: blur(10px);
  animation: glowPulse 2s ease-in-out infinite;
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.6;
  }
}

.completion-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(32, 201, 151, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: #20c997;
}

/* Progress Bar */
.progress-luxury {
  height: 10px;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.08);
}

.progress-luxury .progress-bar {
  background: linear-gradient(90deg, #0d6efd, #0dcaf0, #20c997);
  background-size: 200% 100%;
  border-radius: 10px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Scroll Reveal */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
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

/* Floating Animation */
.floating {
  animation: floating 3s ease-in-out infinite;
}

@keyframes floating {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Icon Pulse */
.icon-pulse {
  animation: iconPulse 2s ease-in-out infinite;
}

@keyframes iconPulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

/* Gradient Text */
.gradient-text {
  background: linear-gradient(135deg, #fff 0%, #e0e7ff 50%, #fff 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 3s ease infinite;
}

@keyframes gradientShift {
  0%,
  100% {
    background-position: 0% center;
  }
  50% {
    background-position: 100% center;
  }
}

/* Button Premium */
.btn-premium {
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%);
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
  transition: left 0.6s ease;
}

.btn-premium:hover::before {
  left: 100%;
}

.btn-premium:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(13, 110, 253, 0.4);
}

/* Badge Premium */
.badge-premium {
  background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(13, 110, 253, 0.3);
}

/* Hover Lift */
.hover-lift {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(13, 110, 253, 0.2);
}
</style>
