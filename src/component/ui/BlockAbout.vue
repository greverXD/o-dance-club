<script setup>
import { ref, onMounted } from "vue"

const props = defineProps({
  about: String,
  index: Number
})

const el = ref(null)
const visible = ref(false)

onMounted(() => {

const observer = new IntersectionObserver(

([entry]) => {

if (entry.isIntersecting) {
visible.value = true
observer.unobserve(entry.target)
}

},

{ threshold: 0.2 }

)

observer.observe(el.value)

})
</script>

<template>

<div
ref="el"
:style="{ transitionDelay: `${index * 120}ms` }"
:class="[

'flex items-center border-l-4 border-[#690022] bg-gray-50 p-4 rounded-md transition-all duration-700',

visible
? 'opacity-100 translate-x-0'
: index % 2 === 0
? 'opacity-0 -translate-x-10'
: 'opacity-0 translate-x-10'

]"
>

{{ about }}

</div>

</template>