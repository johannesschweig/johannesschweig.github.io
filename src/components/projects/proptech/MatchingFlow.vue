<template>
  <figure class='pt-3 mt-3 mb-6'>
    <div class='grid grid-cols-1 lg:grid-cols-[1fr_auto_1.3fr_auto_1.4fr] items-stretch gap-3'>
      <!-- incoming transaction -->
      <div class='rounded-xl border border-light-100 p-5'>
        <div class='text-xs font-medium uppercase tracking-wide text-dark-300'>Bank transaction</div>
        <div class='mt-3 flex items-baseline justify-between gap-2'>
          <span class='font-medium text-dark-100'>{{ transaction.payer }}</span>
          <span class='font-medium text-dark-100'>{{ transaction.amount }}</span>
        </div>
        <div class='mt-3 space-y-2 text-sm'>
          <div
            v-for='f in transaction.fields'
            :key='f.label'>
            <div class='text-xs text-dark-300'>{{ f.label }}</div>
            <div class='text-dark-200'>{{ f.value }}</div>
          </div>
        </div>
      </div>

      <div class='flex items-center justify-center text-light-200'>
        <svg class='h-6 w-6 rotate-90 lg:rotate-0' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true'><path d='M5 12h14M13 6l6 6-6 6' /></svg>
      </div>

      <!-- checks against every active lease -->
      <div class='rounded-xl bg-blue-200 p-5 text-light-100'>
        <div class='text-xs font-medium uppercase tracking-wide text-light-200'>Compared with every lease</div>
        <div class='mt-3 space-y-3'>
          <div
            v-for='c in checks'
            :key='c.name'
            class='rounded-lg bg-white/10 px-3 py-2'>
            <div class='text-sm font-medium text-white'>{{ c.name }}</div>
            <div class='text-xs text-light-200'>{{ c.against }}</div>
          </div>
        </div>
      </div>

      <div class='flex items-center justify-center text-light-200'>
        <svg class='h-6 w-6 rotate-90 lg:rotate-0' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' aria-hidden='true'><path d='M5 12h14M13 6l6 6-6 6' /></svg>
      </div>

      <!-- ranked suggestions and decision -->
      <div class='flex flex-col gap-3'>
        <div class='text-xs font-medium uppercase tracking-wide text-dark-300 lg:pt-5'>Suggested leases</div>
        <div
          v-for='(s, i) in suggestions'
          :key='s.lease'
          :class='["rounded-xl border p-4", i === 0 ? "border-blue-300" : "border-light-100"]'>
          <div class='flex items-baseline justify-between gap-2 text-sm'>
            <span class='font-medium text-dark-100'>{{ s.lease }} · {{ s.tenant }}</span>
            <span class='text-dark-200'>{{ s.rent }}</span>
          </div>
          <div class='mt-2 flex flex-wrap gap-1'>
            <span
              v-for='r in s.results'
              :key='r.check'
              :class='["rounded border px-1.5 py-0.5 text-xs", resultClass(r.result)]'>
              {{ r.check }}
            </span>
          </div>
        </div>
        <div class='rounded-xl border border-dashed border-light-200 p-4 text-sm text-dark-200'>
          The bookkeeper confirms a suggestion or assigns the payment manually. Only then is it booked to the tenant account.
        </div>
      </div>
    </div>
    <div class='mt-4 flex flex-wrap justify-center gap-4 text-xs text-dark-300'>
      <span class='flex items-center gap-1.5'><span :class='["h-3 w-3 rounded border", resultClass("match")]' />matches</span>
      <span class='flex items-center gap-1.5'><span :class='["h-3 w-3 rounded border", resultClass("partial")]' />close</span>
      <span class='flex items-center gap-1.5'><span :class='["h-3 w-3 rounded border", resultClass("miss")]' />no match</span>
    </div>
    <figcaption class='pt-4 pb-3 text-center text-sm text-dark-300'>How the payment matching works (example)</figcaption>
  </figure>
</template>

<script>
export default {
  data() {
    return {
      transaction: {
        payer: 'E. Brandt',
        amount: '€608.19',
        fields: [
          { label: 'Date', value: '05.05.2025' },
          { label: 'IBAN', value: 'DE89 •••• •••• 4711' },
          { label: 'Reference', value: 'Miete Mai 0011.003/01' },
        ],
      },
      checks: [
        { name: 'Amount', against: 'Rent and advance payments in the lease' },
        { name: 'Payer name', against: 'Tenant names on the lease' },
        { name: 'Reference', against: 'Lease number' },
        { name: 'IBAN', against: 'Accounts the tenant paid from before' },
        { name: 'Date', against: 'Lease was active on that day' },
      ],
      suggestions: [
        {
          lease: '0011.003/01',
          tenant: 'Eva Brandt',
          rent: '€608.19',
          results: [
            { check: 'Amount', result: 'match' },
            { check: 'Payer name', result: 'match' },
            { check: 'Reference', result: 'match' },
            { check: 'IBAN', result: 'match' },
            { check: 'Date', result: 'match' },
          ],
        },
        {
          lease: '0011.007/01',
          tenant: 'Anne Seidel',
          rent: '€610.00',
          results: [
            { check: 'Amount', result: 'partial' },
            { check: 'Payer name', result: 'miss' },
            { check: 'Reference', result: 'miss' },
            { check: 'IBAN', result: 'miss' },
            { check: 'Date', result: 'match' },
          ],
        },
      ],
    }
  },
  methods: {
    resultClass(result) {
      return {
        match: 'border-emerald-300 bg-emerald-50 text-emerald-700',
        partial: 'border-amber-300 bg-amber-50 text-amber-700',
        miss: 'border-rose-300 bg-rose-50 text-rose-700',
      }[result]
    }
  }
}
</script>
