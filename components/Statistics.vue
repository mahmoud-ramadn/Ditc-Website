<template>
  <div class="statistics py-14 overflow-x-hidden">
    <div class="container">
      <div class="flex flex-col gap-y-4 items-center text-center">
        <img
          src="~/assets/images/title/statistics.svg"
          alt="rowad title"
          class="w-max max-w-full"
          height="46"
          width="242"
        />
        <p class="lg:w-1/2">
          نفخر بسنوات من الخبرة، ومئات المشاريع الناجحة، وعلاقات قوية مع عملاء
          مميزين. نحن هنا لنضيف قيمة حقيقية لأعمالكم وندعم نجاحكم.
        </p>
      </div>

      <div class="relative pt-12 md:pt-20">
        <img
          src="~/assets/images/textures/statistics.webp"
          alt=""
          role="presentation"
          class="absolute -end-10 -top-10 z-[-1] bg-cover"
        />

        <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div
            v-for="i in 3"
            :key="i"
            class="py-8 px-6 rounded-2xl flex flex-col gap-y-4 items-center bg-green-400/20 border border-green-400/50 border-s-0"
          >
            <p
              class="text-semibold text-base md:text-lg flex items-center justify-center gap-x-2"
            >
              <img
                src="~/assets/images/clients.webp"
                alt=""
                class="w-6 h-6 object-contain"
              />
              عملاء
            </p>
            <h3 class="text-lg md:text-xl font-bold text-green-400">
              + 500 عميل
            </h3>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.statistics {
  background: rgba(30, 180, 183, 0.2);
}
</style>
