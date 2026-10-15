<template>
  <div>
    <ProjectHeader />
    <div class='responsive text-dark-200 pb-16'>
      <h2 class="content-heading1">TL;DR</h2>
      <p>UG Philipp Immobilien, a Berlin property management company, spun off a startup called N3XTUP to build its own
        software, first for itself and later as B2B SaaS for other property managers. When I joined, there was code,
        but no shared idea of what the first release should do. I spent the first months talking to people, cut a long
        wish list down to an MVP and wrote the backlog the developers built from. Much of the work was learning how
        rent, service charges and VAT work and writing the rules down precisely enough to build them.</p>

      <h2 class="content-heading1">Context and my role</h2>
      <p>UG Philipp Immobilien is a family business that has been in Berlin real estate since 1940. Its property
        management is mid-sized and mostly looks after the company's own buildings. The team works with a desktop-era
        property management tool. N3XTUP is the startup spun off from the company to replace it, and later sell the
        replacement to other property managers as B2B SaaS.</p>
      <p>The setup was small: founders on the business side, an external development team, and the property managers and
        bookkeepers who would use the product. I worked as IT Business Analyst and Product Owner, responsible for the
        requirements: discovery, scope, backlog and acceptance. I sat between people who know property management and
        people who know software, and made sure both sides were talking about the same thing.</p>

      <h2 class="content-heading1">The problem</h2>
      <p>Everyone had a different product in mind. The investor talked about an ecosystem with insurance, e-mail and a
        voice-controlled AI copilot. The property managers wanted to find a tenant without opening ten folders in a
        tree view. The bookkeepers wanted to stop confirming every bank transaction by hand. All reasonable, but nobody
        had decided what came first, so the developers were building toward a moving target.</p>
      <p>The legacy tool did its job, but it only stored things. You had to know where to look.</p>

      <h2 class="content-heading1">Discovery</h2>
      <p>I talked to everyone who would touch the product: owner, asset management, property managers, bookkeepers, the
        external tax advisor and a few prospective customers. Watching people work was more useful than the interviews.
        Every morning, a bank file was exported from one program and imported into another. A rent increase took two
        minutes, unless a reference value was missing. The tax advisor did every booking with the keyboard and avoided
        anything that needed the mouse.</p>
      <p>The domain has a lot of small rules. Who pays for the lift when the ground floor doesn't use it? Does the month
        a tenant moves out count as vacancy? How much VAT can you deduct for the stairwell lighting in a building with
        flats and a shop? I learned it step by step, mostly by asking questions that felt naive. Some of them had no
        written answer yet.</p>
      <StakeholderMap />

      <h2 class="content-heading1">Scoping the MVP</h2>
      <p>I started with a spreadsheet with three tabs: MVP, Later, Ecosystem. Every feature got a name next to it, the
        person who asked for it and could explain why. That made it easy to go back to the right person and ask what
        they actually needed.</p>
      <p>The MVP ended up deliberately small: master data for buildings, units and leases, an import from the legacy
        system, basic bookkeeping and the annual service charge statement. That is what the company needs to stop using
        the old tool. Everything else went into Later, ranked, or into Ecosystem, meaning not now.</p>
      <p>After that, a new idea got a practical question: what does it push out of the MVP?</p>
      <MvpScope />

      <h2 class="content-heading1">Wireframes to make decisions concrete</h2>
      <p>I used wireframes to pin down requirements, not to design the interface. I sketched the core screens early,
        walked through them with property managers and bookkeepers in short sessions, and changed them between
        meetings.</p>
      <p>Three changes came out of watching people use the legacy tool: a search for buildings, units and people, with
        favorites and recently opened records, instead of a long tree view; an overview of what needs attention today
        (overdue rent, unassigned payments, upcoming vacancies, due rent increases) instead of an empty start page; and
        a fixed structure of sidebar navigation and tabs that group everything about a building, a unit or a lease.</p>
      <StyledImage :src='buildURL("proptech/wireframe-overview.webp")' alt='Early wireframe of the overview page' :shadow="false" size="w-full" />
      <p>The most useful feedback came from the asset manager, who noticed that my screens showed units and tenants but
        not the lease that connects them. That shaped the domain model below.</p>
      <p>Later I used wireframes to specify the harder flows before writing stories: the service charge statement,
        heating costs, and switching between a view by cost type and a view by tenant.</p>

      <h2 class="content-heading1">A shared domain model</h2>
      <p>Building, unit and lease became the core of the product. The team already used a numbering system on letters
        and bank transfers: building 0035, unit 0035.001, lease 0035.001/01. I kept it, even though a cleaner model
        would have looked nicer on a diagram. People already knew these numbers, and a lease number in a transfer
        reference now points straight to a record.</p>
      <StyledImage :src='buildURL("proptech/app-building.webp")' alt='A building with its units and leases (demo data)' :rounded="true" size="w-full" />

      <h2 class="content-heading1">From domain to backlog: payment matching</h2>
      <p>Bookkeeping was where the time went. Payments came in as a file from the banking software, and every single one
        was confirmed by hand.</p>
      <p>Before writing a story, I wanted to know how the bookkeepers decide where a payment belongs. It came down to a
        handful of checks they do in their heads: Who paid? Does the amount match the rent? Is there a lease number in
        the reference? Do we know the IBAN? Was the lease active on that date? Then there are the cases that break the
        rules: one transfer for two leases, rent paid in two parts, overpayments, a utility bill that belongs to a
        supplier contract and not to a tenant.</p>
      <p>Those checks became the acceptance criteria. The system suggests leases and shows for every check whether it
        matched, so a bookkeeper can see why a suggestion was made and accept or overrule it quickly.</p>
      <MatchingFlow />
      <StyledImage :src='buildURL("proptech/app-matching.webp")' alt='Suggested leases with the result of every check (demo data)' :rounded="true" size="w-full" />
      <p>After the first round of testing I wrote follow-up stories: use the payer's name in the matching, make matches
        easier to read, and filter by assigned and unassigned payments.</p>

      <h2 class="content-heading1">Roadmap and prioritization</h2>
      <p>Once the MVP was well under way, I went through everything in Later with the founders and the future first
        customer. We grouped it into epics, ranked them and wrote the first stories for each. Roles and permissions came
        first, because loan agreements and bank access must not be visible to everyone. Dunning, lease management and
        dashboards came next. Ideas without an owner went to a parking lot.</p>

      <h2 class="content-heading1">Delivery and acceptance</h2>
      <p>Once the production environment was set up, I tested new features and turned what I found into bug reports and
        small tasks, from missing translations to lease numbers that were always 01. The service charge statement got the
        most thorough test: one real building, from master data through a year of bookings to the finished statements,
        including vacancies, tenants moving in during the year, and a mix of flats and commercial units.</p>

      <h2 class="content-heading1">Outcome</h2>
      <ul class='list-disc pl-6'>
        <li>Business, users and developers shared one definition of the first release.</li>
        <li>A backlog of epics and stories the developers could estimate and build from.</li>
        <li>Parts of the MVP are built and running in production, and I tested them: master data, the import from the
          legacy system and bookkeeping with payment matching. The service charge statement was tested end to end with
          one real building.</li>
        <li>A ranked roadmap for the next releases.</li>
      </ul>
    </div>
  </div>
</template>

<script>
import ProjectHeader from '@/components/elements/ProjectHeader.vue'
import StyledImage from '@/components/elements/StyledImage.vue'
import StakeholderMap from '@/components/projects/proptech/StakeholderMap.vue'
import MvpScope from '@/components/projects/proptech/MvpScope.vue'
import MatchingFlow from '@/components/projects/proptech/MatchingFlow.vue'
import { buildURL } from '@/utils'

export default {
  components: {
    ProjectHeader,
    StyledImage,
    StakeholderMap,
    MvpScope,
    MatchingFlow,
  },
  methods: {
    buildURL(src) {
      return buildURL(src)
    }
  }
}
</script>
