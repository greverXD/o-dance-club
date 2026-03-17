import { defineStore } from "pinia"
import { ref } from "vue"

export const useBookingStore = defineStore("booking", () => {

const isOpen = ref(false)

const selectedLvl = ref("")
const selectedImage = ref("")

const levels = ref([
  "LEVEL 0",
  "LEVEL 1",
  "LEVEL 2",
  "LEVEL 3"
])
const images = ref([
  {
    title: "Mountains",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    title: "Ocean",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    title: "Forest",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
  },
  {
    title: "Desert",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  }
])

function openBooking({ lvl, image }) {

  if (lvl) {
    selectedLvl.value = lvl
  }

  if (image) {
    selectedImage.value = image
  }

  isOpen.value = true
  document.body.style.overflow = "hidden"
}

function closeBooking(){
  isOpen.value = false
  document.body.style.overflow = "auto"
}

return {
  isOpen,
  selectedLvl,
  selectedImage,
  levels,
  images,
  openBooking,
  closeBooking
}

})