<template>
  <div id="app">
    <!-- Animated Navigation -->
    <nav
      class="navbar navbar-expand-lg navbar-dark bg-primary shadow-lg fixed-top"
    >
      <div class="container">
        <router-link
          class="navbar-brand d-flex align-items-center brand-glow"
          to="/"
        >
          <i class="bi bi-mortarboard-fill me-2 fs-4 icon-pulse"></i>
          <span class="fw-bold gradient-text">Learning Dashboard</span>
        </router-link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link
                class="nav-link nav-animated"
                to="/"
                active-class="active"
              >
                <i class="bi bi-grid-fill me-1"></i> Dashboard
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Spacer for fixed navbar -->
    <div style="height: 76px"></div>

    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Animated Footer -->
    <footer class="footer-luxury py-5 mt-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start">
            <p class="mb-0 text-white-50">
              <i class="bi bi-heart-fill text-danger me-1 icon-pulse"></i>
              Learning Dashboard - Built with
              <span class="gradient-text fw-bold">Vue.js</span> &
              <span class="gradient-text fw-bold">Bootstrap</span>
            </p>
          </div>
          <div class="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <div class="social-icons">
              <a href="#" class="social-icon"><i class="bi bi-github"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-twitter"></i></a>
              <a href="#" class="social-icon"><i class="bi bi-linkedin"></i></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.main-content {
  min-height: calc(100vh - 200px);
}

.navbar {
  background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%) !important;
  backdrop-filter: blur(10px);
}

.brand-glow {
  transition: all 0.3s ease;
}

.brand-glow:hover {
  text-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
  transform: scale(1.02);
}

.nav-animated {
  position: relative;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.3s ease;
  overflow: hidden;
}

.nav-animated::before {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: white;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-animated:hover::before,
.nav-animated.active::before {
  width: 80%;
}

.nav-animated:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.footer-luxury {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  position: relative;
  overflow: hidden;
}

.footer-luxury::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #0d6efd, #0dcaf0, #20c997, #0d6efd);
  background-size: 300% 100%;
  animation: gradientMove 3s linear infinite;
}

@keyframes gradientMove {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 300% 50%;
  }
}

.social-icons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  text-decoration: none;
}

.social-icon:hover {
  background: linear-gradient(135deg, #0d6efd, #0dcaf0);
  transform: translateY(-5px) scale(1.1);
  box-shadow: 0 10px 25px rgba(13, 110, 253, 0.4);
}

/* Page Transitions */
.page-enter-active,
.page-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.98);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.98);
}
</style>
