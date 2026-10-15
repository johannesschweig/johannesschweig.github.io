<template>
  <div
    class='responsive pt-4 pb-2 md:pt-16 md:pb-4'>
    <div class='mb-8'>
      <div class='text-dark-300 text-sm md:text-base'>{{ project.name }}</div>
      <h1 class="text-4xl leading-12 md:text-6xl md:leading-20 font-medium">{{ project.slogan }}</h1>
    </div>
    <!-- mobile: one row per fact with the label on the left; xl and up: three columns -->
    <div class='grid gap-y-3 mb-6 xl:grid-cols-3 xl:gap-x-8'>
      <div class='grid grid-cols-[5rem_1fr] md:grid-cols-[7rem_1fr] items-baseline gap-x-4 xl:block'>
        <div class='text-dark-300 text-sm md:text-base'>Client</div>
        <h3 class='text-lg md:text-2xl font-medium xl:mt-1'>
          <div
          :key='c'
          v-for='c in project.clients'>
          {{ c }}
          </div>
        </h3>
      </div>
      <div class='grid grid-cols-[5rem_1fr] md:grid-cols-[7rem_1fr] items-baseline gap-x-4 xl:block'>
        <div class='text-dark-300 text-sm md:text-base'>Task</div>
        <h3 class="text-lg md:text-2xl font-medium xl:mt-1">{{ project.task }}</h3>
      </div>
      <div class='grid grid-cols-[5rem_1fr] md:grid-cols-[7rem_1fr] items-baseline gap-x-4 xl:block'>
        <div class='text-dark-300 text-sm md:text-base'>Timeline</div>
        <h3 class="text-lg md:text-2xl font-medium xl:mt-1">{{ project.date }}</h3>
      </div>
    </div>
  </div>
</template>

<script>
import { projData } from '@/utils/projects.js'

export default {
  data() {
    return {
      project: null
    }
  },
  // check which project this ProjectHeader belongs to
  created() {
    this.project = projData.filter((e) => e.route == this.$route.path)[0]
  }
}
</script>