# 🎨 Learning Dashboard - Animations & Effects Guide

## 🌟 Live Demo

**[View Live Demo](https://y4ud3dahv7rhs.ok.kimi.link/demo.html)**

---

## ✨ Animations & Effects Added

### 1. 🎯 Page Transitions

- **Fade + Scale Transition**: Smooth page switching with opacity and scale animation
- **Slide Up Effect**: Pages enter from bottom with 30px offset
- **Duration**: 500ms with cubic-bezier easing

### 2. 🏠 Dashboard Animations

#### Hero Section

- **Animated Background**: Radial gradient pulses with 8s animation
- **Floating Particles**: 20 particles float upward with staggered delays
- **Glassmorphism Stats Card**: Frosted glass effect with backdrop blur
- **Floating Icons**: Stat icons gently float up and down
- **Animated Gradient Text**: Title text has shifting gradient

#### Course Cards

- **Hover Lift**: Cards lift 10px and scale 1.02 on hover
- **Gradient Top Bar**: Colorful gradient appears on hover
- **Image Zoom**: Course images scale 1.05 on hover
- **Shimmer Progress Bar**: Animated gradient shine effect
- **Staggered Entrance**: Cards appear with 100ms delays

#### Completed Cards

- **Success Glow**: Pulsing green glow around completed courses
- **Completion Overlay**: Green tint with award icon

### 3. 📚 Course Detail Animations

#### Header

- **Rotating Glow**: Large gradient orb rotates behind content
- **Milestone Dots**: Progress dots light up sequentially
- **Circular Progress Ring**: SVG ring fills with animation

#### Lesson Cards

- **Slide Right on Hover**: Cards shift 8px right
- **Side Indicator**: Colored bar on left edge
- **Status Circle Animation**: Checkmark appears with pop effect
- **Type Badges**: Video/Reading/Quiz with gradient backgrounds

### 4. 📖 Lesson View Animations

#### Video Player

- **Pulsing Play Button**: Play button pulses to attract attention
- **Hover Scale**: Button scales 1.1 on hover
- **Control Bar**: Styled video controls preview

#### Content Cards

- **Concept Items**: Slide right on hover
- **Resource Cards**: Lift 8px with icon rotation on hover
- **Alert Box**: Styled info box with icon

#### Progress Ring

- **SVG Ring Animation**: Stroke fills with smooth animation
- **Percentage Counter**: Animated number display

### 5. 📝 Quiz View Animations

#### Timer

- **Circular Timer**: SVG countdown with gradient stroke
- **Warning Pulse**: Timer pulses when under 60 seconds
- **Smooth Updates**: 1-second transitions

#### Question Cards

- **Option Selection**: Selected option scales and changes color
- **Hover Effects**: Options slide right on hover
- **Letter Animation**: Option letters change background

#### Question Navigator

- **Current Question**: Primary gradient highlight
- **Answered Questions**: Green background
- **Hover Lift**: Buttons lift on hover

#### Submit Modal

- **Backdrop Blur**: Frosted glass overlay
- **Scale Animation**: Modal scales in/out
- **Stats Grid**: Animated stat boxes

### 6. 🏆 Quiz Result Animations

#### Result Card

- **Glow Effect**: Large pulsing gradient behind card
- **Icon Pop**: Trophy icon pops in with bounce
- **Sparkles**: Animated sparkles around success icon
- **Staggered Sparkles**: 6 sparkles with different delays

#### Score Circle

- **SVG Progress Ring**: Animated stroke fill
- **Score Counter**: Animated number counting up
- **Gradient Stroke**: Success/warning gradients

#### Stat Cards

- **Hover Lift**: Cards lift 5px on hover
- **Color Coding**: Green/Yellow/Blue for correct/incorrect/total
- **Icon Animation**: Icons in circular backgrounds

#### Review Cards

- **Side Indicator**: Colored bar (green/red)
- **Option Highlighting**: Correct/wrong answers highlighted
- **Explanation Box**: Yellow alert-style box

### 7. 🎨 Global Effects

#### Glassmorphism

- **Frosted Glass**: `backdrop-filter: blur(20px)`
- **Semi-transparent Backgrounds**: White/black with opacity
- **Border Highlights**: Subtle borders for depth

#### Buttons

- **Shine Effect**: Light sweep animation on hover
- **Lift Effect**: Buttons lift 2-3px on hover
- **Shadow Growth**: Shadows expand on hover
- **Gradient Backgrounds**: Primary gradient on premium buttons

#### Progress Bars

- **Shimmer Animation**: Gradient moves continuously
- **Smooth Transitions**: Width changes animate over 1s
- **Multi-color Gradient**: Blue to cyan to green

#### Scrollbar

- **Custom Styling**: Gradient thumb
- **Hover Effect**: Darker on hover

#### Footer

- **Animated Border**: Gradient line moves continuously
- **Social Icons**: Lift and rotate on hover

### 8. 📜 Scroll Animations

#### Reveal on Scroll

- **Fade In Up**: Elements fade and slide up when entering viewport
- **Staggered Delays**: Items appear sequentially
- **Threshold**: 10% visibility triggers animation

### 9. 🎭 Keyframe Animations

```css
/* Fade In Up */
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

/* Float */
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Pulse */
@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Shimmer */
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* Glow Pulse */
@keyframes glowPulse {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.6;
  }
}

/* Particle Float */
@keyframes particleFloat {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  100% {
    transform: translateY(-100vh) rotate(720deg);
    opacity: 0;
  }
}

/* Icon Pop */
@keyframes iconPop {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

/* Sparkle */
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
```

---

## 🛠️ How to Use

### Adding Animations to Elements

```vue
<!-- Fade in up animation -->
<div class="fade-in-up">Content</div>

<!-- Scroll reveal -->
<div class="reveal">Content appears on scroll</div>

<!-- Floating animation -->
<i class="bi bi-star floating"></i>

<!-- Pulse animation -->
<i class="bi bi-heart icon-pulse"></i>
```

### Custom Animation Hook

```typescript
import { useScrollReveal, useCountUp } from "@/hooks/useAnimations";

// Scroll reveal
useScrollReveal();

// Count up animation
const count = useCountUp(100, 2000); // Count to 100 over 2 seconds
```

---

## 🎨 Color Gradients Used

| Name    | Gradient              |
| ------- | --------------------- |
| Primary | `#0d6efd` → `#6610f2` |
| Success | `#20c997` → `#0dcaf0` |
| Warning | `#ffc107` → `#fd7e14` |
| Danger  | `#dc3545` → `#fd7e14` |

---

## 📦 Files Added/Modified

```
src/
├── styles/
│   └── animations.css      # Global animations
├── hooks/
│   └── useAnimations.ts    # Animation composables
├── views/
│   ├── Dashboard.vue       # Enhanced with particles, cards
│   ├── CourseDetail.vue    # Enhanced with progress ring
│   ├── LessonView.vue      # Enhanced with video player
│   ├── QuizView.vue        # Enhanced with timer
│   └── QuizResult.vue      # Enhanced with sparkles
├── App.vue                 # Enhanced navbar & footer
└── main.ts                 # Added animations.css import
```

---

## 🚀 Performance Tips

1. **Use `transform` and `opacity`** for animations (GPU accelerated)
2. **Add `will-change`** for complex animations
3. **Use `IntersectionObserver`** for scroll animations
4. **Debounce scroll events** to prevent jank
5. **Prefer CSS animations** over JavaScript when possible
