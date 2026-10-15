<template>
  <figure class='pt-3 mt-3 mb-6'>
    <div class='grid grid-cols-1 md:grid-cols-3 gap-4'>
      <div class='rounded-xl bg-blue-200 p-5 text-light-100'>
        <div class='text-lg font-medium text-white'>MVP</div>
        <div class='mt-1 text-sm'>Needed to replace the legacy tool in daily work</div>
        <div role='list' class='mt-4 space-y-3'>
          <div role='listitem'
            v-for='f in mvp'
            :key='f'
            class='rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white'>
            {{ f }}
          </div>
        </div>
      </div>
      <div class='rounded-xl border border-light-100 p-5'>
        <div class='text-lg font-medium text-dark-100'>Later</div>
        <div class='mt-1 text-sm text-dark-300'>Ranked epics for the following releases</div>
        <div role='list' class='mt-4 space-y-1'>
          <div role='listitem'
            v-for='(f, i) in later'
            :key='f'
            class='flex gap-3 text-sm text-dark-200'>
            <span class='w-5 shrink-0 text-right text-dark-300'>{{ i + 1 }}</span>
            <span>{{ f }}</span>
          </div>
          <div role='listitem' class='flex gap-3 text-sm text-dark-300'>
            <span class='w-5 shrink-0 text-right'>…</span>
            <span>and more</span>
          </div>
        </div>
      </div>
      <div class='rounded-xl border border-dashed border-light-200 p-5'>
        <div class='text-lg font-medium text-dark-100'>Ecosystem</div>
        <div class='mt-1 text-sm text-dark-300'>Long-term vision, kept out of the backlog</div>
        <div role='list' class='mt-4 space-y-1'>
          <div role='listitem'
            v-for='f in ecosystem'
            :key='f'
            class='text-sm text-dark-300'>
            {{ f }}
          </div>
        </div>
      </div>
    </div>
    <figcaption class='pt-4 pb-3 text-center text-sm text-dark-300'>MVP scope and prioritized roadmap</figcaption>
  </figure>
</template>

<script>
export default {
  data() {
    return {
      mvp: [
        'Master data for buildings, units and leases',
        'Data import from the legacy system',
        'Basic bookkeeping with payment matching',
        'Service charge statement',
        'Internal rollout',
      ],
      later: [
        'Roles and permissions',
        'Dunning',
        'Lease management',
        'Dashboards',
      ],
      ecosystem: [
        'Services around the core product',
        'AI-assisted features',
      ],
    }
  }
}
</script>
