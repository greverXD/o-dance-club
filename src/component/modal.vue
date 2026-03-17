<script setup>
import { ref, onMounted, onUnmounted } from "vue"
import { useBookingStore } from "@/stores/pinia"

const booking = useBookingStore()
const error = ref("")

function sendTelegram() {

  const lvl = booking.selectedLvl
  const title = booking.selectedImage

  if (!lvl || !title) {
    error.value = "Пожалуйста выберите уровень и название"
    return
  }

  error.value = ""

  const text = `Здравствуйте! Хочу записаться на ${lvl} ${title}`
  const username = "pakizh_38"

  const url = `https://t.me/${username}?text=${encodeURIComponent(text)}`

  window.open(url, "_blank")
}

function handleEsc(e) {
  if (e.key === "Escape") {
    booking.closeBooking()
  }
}

onMounted(() => {
  window.addEventListener("keydown", handleEsc)
})

onUnmounted(() => {
  window.removeEventListener("keydown", handleEsc)
})
</script>

<template>

<div
v-if="booking.isOpen"
@click="booking.closeBooking"
class="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
>
<div
@click.stop
class="bg-white p-8 rounded-2xl w-[420px] relative"
>
<button
@click="booking.closeBooking"
class="absolute top-4 right-4 text-xl"
>
✕
</button>
<h2 class="text-2xl font-semibold mb-6">
Booking
</h2>
<div class="flex flex-col gap-4">
<label class="font-medium">Level</label>
<select
v-model="booking.selectedLvl"
@change="error = ''"
class="border rounded-lg p-2"
>
<option disabled value="">
Выберите уровень
</option>
<option
v-for="lvl in booking.levels"
:key="lvl"
:value="lvl"
>
{{ lvl }}
</option>

</select>
<label class="font-medium">Image</label>
<select
v-model="booking.selectedImage"
@change="error = ''"
class="border rounded-lg p-2"
>

<option disabled value="">
Выберите название
</option>

<option
v-for="img in booking.images"
:key="img.title"
:value="img.title"
>
{{ img.title }}
</option>

</select>
<button
@click="sendTelegram"
class="mt-6 bg-[#690022] text-white py-3 rounded-xl hover:scale-105 transition"
>
Отправить
</button>
<p
v-if="error"
class="text-red-500 text-sm"
>
{{ error }}
</p>
</div>
</div>
</div>

</template>