<template>
  <figure class='pt-3 mt-3 mb-6'>
    <div class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
      <div
        v-for='s in stakeholders'
        :key='s.role'
        class='rounded-xl border border-light-100 p-5'>
        <div class='font-medium text-dark-100'>{{ s.role }}</div>
        <div class='mt-2 text-sm leading-6 text-dark-300'>{{ s.need }}</div>
      </div>
    </div>
    <figcaption class='pt-4 pb-3 text-center text-sm text-dark-300'>Stakeholders and what they needed from the product</figcaption>
  </figure>
</template>

<script>
export default {
  data() {
    return {
      stakeholders: [
        { role: 'Owner and investor', need: 'A secure, modern platform that can grow into a product for other property managers.' },
        { role: 'Asset management', need: 'An overview of overdue rent, vacancies and expiring contracts, without digging for it.' },
        { role: 'Property managers', need: 'Find any building, unit or tenant in seconds and know what needs attention today.' },
        { role: 'Bookkeepers', need: 'Less manual work assigning payments, and correct service charge statements.' },
        { role: 'Tax advisor', need: 'Clean VAT bookings and exports that fit into the accounting software.' },
        { role: 'Development team', need: 'Clear, stable requirements and a priority order to build against.' },
      ]
    }
  }
}
</script>
