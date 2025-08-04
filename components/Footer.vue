<template>
  <footer>
    <div
      class="footer-main relative before:absolute before:content-[''] before:start-0 before:bottom-0 before:w-1/2 before:h-full before:z-[-1]"
    >
      <div
        class="py-10 container flex flex-col sm:flex-row flex-wrap justify-between gap-y-6 gap-x-8"
      >
        <div class="w-full lg:w-[400px]">
          <nuxt-link to="#">
            <img
              src="~/assets/images/logo.svg"
              alt="logo"
              width="95"
              height="32"
            />
          </nuxt-link>
          <p class="mt-4 lg:w-4/5">
            هذا النص مثال علي الكلام المكتوب في هذه المنطقة ولا يمثل اي محتوي
            حقيقي،هذا النص
          </p>
          <social-links class="mt-4" />
          <div class="flex items-center flex-wrap gap-x-4 mt-4">
            <a
              href="mailto:event@example.com"
              target="_blank"
              class="flex items-center gap-x-2 font-medium"
            >
              event@example.com
              <svg-icon name="sms" class="w-4 h-4 fill-white" />
            </a>
            <a
              href="tel:+9660000000000"
              target="_blank"
              class="flex items-center gap-x-2 font-medium"
            >
              +9660000000000
              <svg-icon name="phone" class="w-4 h-4 fill-white" />
            </a>
          </div>
        </div>
        <div>
          <h3 class="font-semibold">روابط سريعة</h3>
          <div class="flex flex-col gap-y-2 mt-4">
            <nuxt-link to="#" class="py-2"> عنوان </nuxt-link>
            <nuxt-link to="#" class="py-2"> عنوان </nuxt-link>
          </div>
        </div>

        <div>
          <h3 class="font-semibold">عن DITC</h3>
          <div class="flex flex-col gap-y-2 mt-4">
            <nuxt-link to="faqs" class="py-2"> الاسئلة المتكررة </nuxt-link>
            <nuxt-link to="#" class="py-2"> من نحن </nuxt-link>
            <nuxt-link to="#" class="py-2">سياسة الخصوصية</nuxt-link>
          </div>
        </div>

        <div>
          <h3 class="font-semibold">روابط سريعة</h3>
          <div class="flex flex-col gap-y-2 mt-4">
            <nuxt-link to="#" class="py-2"> عنوان </nuxt-link>
            <nuxt-link to="#" class="py-2"> عنوان </nuxt-link>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white">
      <p class="container py-4 text-xs font-medium text-gray-600 text-center">
        جميع الحقوق محفوظه لدي منصة DITC المملكة العربية السعودية
      </p>
    </div>
  </footer>
</template>

<style lang="postcss" scoped>
.footer-main {
  background: linear-gradient(
    180deg,
    rgba(0, 27, 54, 0) 0%,
    rgba(30, 180, 183, 0.15) 116.15%
  );
}
</style>
