<script setup>
import BlockLesson from "./ui/BlockLesson.vue"

const level = [
{
level: "LEVEL 0",
myLevel: "НАЧИНАЮЩИЕ С 0",
disc: "Нет опыта, менее 1 года в латине"
},
{
level: "LEVEL 1",
myLevel: "НАЧИНАЮЩИЕ",
disc: "От 1 года опыта в латине или был опыт в других видах танцев"
},
{
level: "LEVEL 2",
myLevel: "НАЧИНАЮЩИЕ +",
disc: "От 2 лет опыта в латине"
},
{
level: "LEVEL 3",
myLevel: "ПРОДОЛЖАЮЩИЕ",
disc: "Более 3 лет опыта в латине, действующие спортсменки, танцовщицы, ProAm"
}
]
</script>

<template>

<div class="w-full flex justify-center py-24">

<div class="w-full max-w-[1200px] px-6">

<h2 class="text-2xl md:text-4xl text-[#690022] text-center mb-16">
Формат занятий
</h2>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

<BlockLesson
v-for="(levelItem,index) in level"
:key="index"
:level="levelItem.level"
:mylevel="levelItem.myLevel"
:disc="levelItem.disc"
/>

</div>

</div>

</div>

</template>