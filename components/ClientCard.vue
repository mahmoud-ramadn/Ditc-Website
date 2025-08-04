<template>
  <div class="bg-white/20 rounded-2xl p-6 flex flex-col gap-y-5">
    <svg-icon name="quote-up" class="w-10 h-10 self-end" />
    <p class="text-sm leading-[30px]">
      كانت تجربتنا مع DITC استثنائية بكل المقاييس. فريقهم محترف وملتزم، وقد
      تمكنوا من تقديم حلول برمجية متكاملة تجاوزت توقعاتنا. بفضلهم، أصبحنا أكثر
      كفاءة، ووصلنا لجمهور أكبر بطريقة سلسة وعصرية
    </p>
    <div
      class="flex items-center justify-between flex-wrap gap-x-4 gap-y-3 w-full"
    >
      <div class="flex items-center gap-4">
        <div
          class="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-white"
        >
          <img
            src="~/assets/images/our-works.png"
            alt="our works"
            class="w-full aspect-square object-fill"
          />
        </div>

        <p class="font-semibold">محمد احمد</p>
      </div>

      <NuxtRating
        :read-only="true"
        :rating-value="3.5"
        :rating-size="16"
        inactive-color="rgba(255, 255, 255, 0.2)"
        active-color="#FFC107"
        :rounded-corners="true"
      />
    </div>
  </div>
</template>
