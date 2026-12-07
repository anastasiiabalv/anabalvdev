<template>
  <article class="flex max-w-[46em] flex-col gap-10 py-[clamp(48px,8vw,96px)]">
    <header class="flex flex-col gap-4">
      <p class="eyebrow">// Privacy</p>
      <h1 class="hero-title">Privacy</h1>
      <p class="m-0 font-mono text-sm text-ink-400">Last updated: 6 December 2026</p>
    </header>

    <section>
      <h2>Who I am</h2>
      <p>
        This website is run by Anastasiia Balieieva, who is responsible for your data (the "controller" under the GDPR).
        You can reach me through the contact form on this site or by e-mail at
        <a :href="`mailto:${email}`" class="link-accent">{{ email }}</a
        >.
      </p>
    </section>

    <section>
      <h2>What is collected</h2>
      <ul class="bullet-list">
        <li>
          <strong>Visits.</strong> When you open the site, technical data is processed: your IP address, browser and
          device type, the page you open and the site you came from. Two services do this: <strong>Cloudflare</strong>,
          which delivers and protects the site and counts visits (Cloudflare Web Analytics), and
          <strong>Metricool</strong>, which counts visits. Neither sets cookies or stores anything in your browser.
        </li>
        <li>
          <strong>Contact form.</strong> If you write to me, I get your name, e-mail and message. They are sent to my
          mailbox through <strong>Resend</strong>, an e-mail delivery service.
        </li>
      </ul>
    </section>

    <section>
      <h2>Why</h2>
      <ul class="bullet-list">
        <li>Visit statistics and the site's security: my legitimate interest (Art. 6(1)(f) GDPR).</li>
        <li>Contact form: to answer you (Art. 6(1)(b) and (f) GDPR).</li>
      </ul>
    </section>

    <section>
      <h2>How long</h2>
      <ul class="bullet-list">
        <li>Visit data is used only as statistics and is not linked to you.</li>
        <li>Server logs are kept for up to 14 days.</li>
        <li>Messages are kept as long as needed to answer you and for any work we agree on afterwards.</li>
      </ul>
    </section>

    <section>
      <h2>Who else gets it</h2>
      <p>
        Only the services named above and my hosting provider. Some of them are outside the EU. In that case the
        transfer is protected by the EUâ€“US Data Privacy Framework or by Standard Contractual Clauses.
      </p>
    </section>

    <section>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your data, limit or object to its use, or take a copy of it. Write to me
        at <a :href="`mailto:${email}`" class="link-accent">{{ email }}</a> or through the contact form. You can also
        complain to the Polish data protection authority: UODO, ul. Stawki 2, 00-193 Warsaw,
        <a href="https://uodo.gov.pl" target="_blank" rel="noopener" class="link-accent">uodo.gov.pl</a>.
      </p>
    </section>
  </article>
</template>

<script lang="ts" setup>
// the same page lives in anastasiiabalv and anastasiiabalv.dev: keep the texts in step
const email = 'ana@anastasiiabalv.com'

usePageSeo({
  title: 'Privacy',
  description: 'How this site handles your data: visits, the contact form, your rights.',
  path: '/privacy'
})
</script>

<style scoped>
@reference '@/assets/css/main.css';

section {
  @apply flex flex-col gap-3;
}
h2 {
  @apply m-0 font-mono text-xl font-normal text-milk;
}
p {
  @apply m-0 leading-[1.65] text-pretty text-gray;
}
strong {
  @apply font-semibold text-milk;
}
</style>
