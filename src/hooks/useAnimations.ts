import { ref, onMounted, onUnmounted } from "vue";

export function useScrollReveal() {
  const revealElements = ref<HTMLElement[]>([]);

  const reveal = () => {
    revealElements.value.forEach((el) => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < windowHeight - elementVisible) {
        el.classList.add("active");
      }
    });
  };

  onMounted(() => {
    revealElements.value = Array.from(document.querySelectorAll(".reveal"));
    window.addEventListener("scroll", reveal);
    reveal();
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", reveal);
  });
}

export function useCountUp(targetValue: number, duration: number = 2000) {
  const currentValue = ref(0);

  onMounted(() => {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      currentValue.value = Math.floor(targetValue * easeOutQuart);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  });

  return currentValue;
}

export function useStaggerAnimation(
  itemCount: number,
  baseDelay: number = 100,
) {
  const delays = ref<number[]>([]);

  onMounted(() => {
    delays.value = Array.from({ length: itemCount }, (_, i) => i * baseDelay);
  });

  return delays;
}
