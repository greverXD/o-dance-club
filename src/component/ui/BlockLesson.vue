<script setup>
import { useBookingStore } from "@/stores/pinia"

const booking = useBookingStore()

defineProps({
level: String,
myLevel: String,
disc: String
})
</script>

<template>

<div class="flex flex-col justify-between p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition group min-h-[260px]">

<div class="flex flex-col gap-4">

<div class="flex items-center">

<svg class="w-6 h-6 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
d="M4 4v5h.582m15.356 2A49.474 49.474 0 0112 4.5a49.474 49.474 0 01-7.944 6.5M4 9h16v11a1 1 0 01-1 1H5a1 1 0 01-1-1V9z"/>
</svg>

<h3 class="text-lg font-bold">
{{ level }}
</h3>

</div>

<h4 class="text-md font-semibold">
{{ myLevel }}
</h4>

<p class="text-gray-600 text-sm">
{{ disc }}
</p>

</div>


<button
@click="booking.openBooking({ lvl: level })"
class="mt-6 bg-[#690022] text-white py-2 rounded-lg hover:scale-105 transition"
>
Записаться
</button>

</div>

</template>