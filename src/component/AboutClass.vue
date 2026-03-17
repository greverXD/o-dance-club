<script setup>
import BlockAbout from "./ui/BlockAbout.vue"

const about = [
"You're in a supportive community.",
"Classes provide a huge emotional boost of energy and renewed strength.",
"My classes alternate between cardio and stretching, which is critical for dancing fully and beautifully!",
"At the end of the class, we recharge with energy through meditation.",
"At the end of the class, we recharge with energy through meditation."
]
</script>

<template>

<div class="w-full flex justify-center py-24">

<div class="w-full max-w-[1100px] px-6">

<h2 class="text-2xl md:text-4xl text-[#690022] text-center mb-16">
In my classes You feel comfortable
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6">

<BlockAbout
v-for="(item,index) in about"
:key="index"
:about="item"
:index="index"
/>

</div>

</div>

</div>

</template>