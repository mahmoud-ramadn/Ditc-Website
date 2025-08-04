<template>
  <div class="pb-10">
    <sub-hero />
    <div class="relative container mt-14">
      <div class="bg-white/20 rounded-2xl py-8 px-6">
        <p class="flex items-center gap-x-4 leading-8 text-sm md:text-base">
          <span
            class="w-6 h-6 flex items-center justify-center bg-white/50 rounded-full shrink-0"
          >
            <svg-icon name="arrow-left" class="w-3 h-3 fill-white" />
          </span>
          كل عمل مميز يبدأ بتعريف هويته بشكل مبتكر و هادف و لذلك نساعدك على
          اختيار الهوية الأفضل لمشروعك و التى تعبر عنك و عن أهدافك و تبرز رسالتك
          في سوق العمل وفي وجود تنافس الشركات لسعيها للوصول الى العملاء والظهور
          بشكل مميز
        </p>

        <div class="flex flex-col gap-y-4 mt-6">
          <p
            v-for="i in 5"
            :key="i"
            class="text-sm font-medium relative ps-6 before:absolute before:content-[''] before:w-2 before:h-2 before:rounded-full before:bg-green-400 before:top-1/2 before:-translate-y-1/2 before:start-0"
          >
            شعار مميز وقوي
          </p>
        </div>
      </div>

      <nuxt-link
        to="/contact-us"
        class="btn !px-14 lg:w-[340px] w-max block mx-auto mt-10"
      >
        تواصل معنا
      </nuxt-link>

      <img
        src="~/assets/images/textures/rectangle-small.webp"
        alt=""
        role="presentation"
        class="absolute start-0 top-6 z-[-1] bg-cover"
      />

      <projects-slider />
    </div>
  </div>
</template>
