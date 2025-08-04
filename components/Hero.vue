<template>
  <div class="relative overflow-x-hidden">
    <div
      class="container flex flex-col gap-y-6 items-center justify-center text-center py-10 lg:py-52 mt-10 relative"
    >
      <h1 class="text-3xl md:text-4xl font-bold">
        شركة سعودية مصرحة من هيئة الاتصالات و وزارة التجارة
      </h1>
      <p class="text-base md:text-lg md:w-3/5 mx-auto">
        نقدم لك أفضل الحلول البرمجية لتحويل أفكارك إلى واقع مبتكر، حيث نجمع بين
        التقنية المتقدمة والتصميم الذكي لخلق تجربة استثنائية. رؤيتك، طموحنا دعنا
        نبني مستقبلًا متميزًا معًا
      </p>

      <div
        class="flex flex-col md:flex-row justify-center gap-x-4 gap-y-2 mt-6 md:mt-10"
      >
        <a
          href="#"
          class="bg-green-400 p-3 rounded-lg font-bold w-48 border border-green-400 transition-all duration-all hover:text-green-400 hover:bg-green-400/10"
        >
          تواصل معنا
        </a>
        <a
          :href="data?.data?.profile_file ?? '#'"
          target="_blank"
          class="border border-white p-3 rounded-lg font-bold w-48 transition-all duration-all hover:bg-white hover:text-green-900"
          :aria-disabled="!data?.data?.profile_file"
        >
          حمل بروفايل الشركة
        </a>
      </div>

      <div
        class="blur-bg w-[380px] h-[380px] absolute -top-1/2 end-0 bg-green-400/30 rounded-full z-[-1]"
      ></div>

      <img
        src="~/assets/images/textures/hero-bg.webp"
        alt=""
        role="presentation"
        class="absolute start-0 top-0 w-full h-full z-[-1] bg-cover"
      />

      <img
        src="~/assets/images/textures/hero-bottom.webp"
        alt=""
        role="presentation"
        class="absolute start-0 bottom-0 z-[-1] bg-cover"
      />

      <img
        src="~/assets/images/textures/rectangle-small.webp"
        alt=""
        role="presentation"
        class="absolute start-0 top-0 z-[-1] bg-cover"
      />

      <img
        src="~/assets/images/textures/rectangle-big.webp"
        alt=""
        role="presentation"
        class="absolute end-0 top-13 z-[-1] bg-cover"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
const { data } = await useAbout();
</script>

<style lang="postcss" scoped>
.blur-bg {
  filter: blur(150px);
}
</style>
