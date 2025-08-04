<template>
  <header class="fixed w-full h-auto start-0 top-0 z-50 py-3.5 bg-green-950">
    <div class="container flex justify-between items-center gap-x-4">
      <a href="/">
        <img src="~/assets/images/logo.svg" alt="logo" width="95" height="32" />
      </a>

      <div class="md:flex items-center gap-x-4 justify-center hidden">
        <nuxt-link to="/" class="text-sm py-2 px-4"> الرئيسية </nuxt-link>
        <a href="#" class="text-sm py-2 px-4"> عنا </a>
      </div>

      <nuxt-link to="/contact-us" class="btn"> تواصل معنا </nuxt-link>
    </div>
  </header>
</template>
