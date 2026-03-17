<script setup>
import { useBookingStore } from "@/stores/pinia"

const booking = useBookingStore()
</script>

<template>

<div class="w-full flex justify-center py-20">

<div class="w-full max-w-[1200px] px-4 grid grid-cols-1 md:grid-cols-4 gap-4">

<div
v-for="img in booking.images"
:key="img.title"
class="relative group overflow-hidden rounded-xl cursor-pointer"
@click="booking.openBooking({ image: img.title })"
>

<img
:src="img.url"
class="w-full h-[300px] object-cover transition duration-500 group-hover:scale-110"
/>

<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

<div class="absolute bottom-4 left-4 text-white text-lg font-semibold">
{{ img.title }}
</div>

</div>

</div>

</div>

</template>