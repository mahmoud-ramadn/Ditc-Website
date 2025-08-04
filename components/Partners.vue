<template>
  <div class="py-10 relative">
    <div class="container flex flex-col gap-y-4 items-center text-center">
      <img
        src="~/assets/images/title/partners.svg"
        alt="rowad title"
        class="w-max max-w-full"
        height="46"
        width="242"
      />
      <p class="lg:w-1/2">
        شركاؤنا هم جزء أساسي من نجاحنا، ونحن ملتزمون بتقديم حلول متكاملة من خلال
        تعاون مثمر مع أفضل الشركات في السوق لتحقيق نتائج متميزة
      </p>

      <div class="container relative pt-14 lg:pt-20 relative">
        <img
          src="~/assets/images/textures/line.png"
          alt=""
          role="presentation"
          class="absolute start-6 -top-2/3 z-[-1] opacity-50 h-24"
        />

        <img
          src="~/assets/images/textures/line.png"
          alt=""
          role="presentation"
          class="absolute end-6 -top-2/3 z-[-1] opacity-50 h-24"
        />
      </div>

      <div
        class="p-8 border border-white/50 rounded-3xl w-full bg-white/20 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 md:gap-x-6 gap-y-6 md:gap-y-10"
      >
        <div v-for="i in 12" :key="i" class="flex items-center gap-4">
          <img
            src="~/assets/images/may-fatora.webp"
            alt=""
            class="w-10 h-10 object-contain"
          />
          <p class="font-medium">ماي فاتورة</p>
        </div>
      </div>
    </div>

    <img
      src="~/assets/images/textures/line.png"
      alt=""
      role="presentation"
      class="absolute start-1/2 translate-x-1/2 -top-1/4 z-[-1] h-28"
    />
  </div>
</template>
