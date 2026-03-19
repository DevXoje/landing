<template>
  <section class="avatar-example">
    <div
      ref="avatar"
      class="avatar"
      role="img"
      aria-label="Avatar demo"
    />
    <p class="caption">
      Avatar placeholder (GSAP/ScrollTrigger sample)
    </p>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const avatar = ref(null);
let tween;
let trigger;

onMounted(() => {
  if (!avatar.value) return;

  gsap.registerPlugin(ScrollTrigger);

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    gsap.set(avatar.value, { opacity: 1, scale: 1 });
    return;
  }

  tween = gsap.to(avatar.value, {
    scale: 1.2,
    opacity: 1,
    duration: 1,
    ease: "power2.out",
  });

  trigger = ScrollTrigger.create({
    trigger: avatar.value,
    start: "top 80%",
    end: "bottom 20%",
    animation: tween,
    scrub: true,
  });
});

onBeforeUnmount(() => {
  if (trigger) trigger.kill();
  if (tween) tween.kill();
});
</script>

<style scoped>
.avatar-example {
  display: grid;
  place-items: center;
  min-height: 60vh;
}

.avatar {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6d83f2, #b26df2);
  opacity: 0.6;
  transform: scale(0.9);
}

.caption {
  margin-top: 1rem;
  color: #444;
  font-size: 0.95rem;
}
</style>
