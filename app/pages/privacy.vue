<script setup lang="ts">
useSeoMeta({
  title: 'Privacy',
  description: 'What this site knows about you, and what happens to your email address if you subscribe.',
})
</script>

<template>
  <div class="container privacy">
    <h1 class="page-title">
      Privacy
    </h1>
    <div class="prose">
      <p>This is my personal site. I'm Mário Balça, and I'm responsible for what happens to your data here. You can write to me at <a href="mailto:hello@mariobalca.com">hello@mariobalca.com</a>.</p>

      <h2>If you just read</h2>
      <p>There are no analytics, ads or cookies on this site. If you switch between light and dark, your browser remembers it, and that never leaves your device. The server may log your IP address and the page you asked for, to keep the site running and safe.</p>
      <p>Images in posts come from Tamable's storage. Some posts show a YouTube video or a post from X. Those load from YouTube and X, which then see your IP address and may set their own cookies.</p>

      <h2 id="email">If you get my posts by email</h2>
      <p>I use your email address to send you new posts from this blog, because you asked for them (your consent). You confirm it from your inbox first, and you can unsubscribe with the link in every post.</p>
      <p>I keep when and on which page you signed up, and when you confirmed, to show that you asked. I also keep which emails were sent to you, and if one bounced or was reported as spam. I don't track whether you open them or what you click.</p>
      <p>How long it's kept:</p>
      <ul>
        <li>While you're subscribed, for as long as I send posts by email.</li>
        <li>If you never confirm, your address is deleted after 30 days.</li>
        <li>If you unsubscribe, it's deleted after a year.</li>
        <li>If your address stops working or you report an email, it's kept only so this blog never emails you again.</li>
        <li>The IP addresses you signed up and confirmed from are deleted after 30 days.</li>
      </ul>
      <p><a href="https://tamable.app">Tamable</a>, which I make with my company, Sparkling Opinions, Lda, in Portugal, keeps the list and sends the emails. They're delivered by Resend, which stores them in the United States for 30 days under the European Commission's Standard Contractual Clauses. I don't give your address to anyone else. Tamable's <a href="https://tamable.app/privacy#readers">privacy policy</a> has the details.</p>

      <h2>Your rights</h2>
      <p>Write to me to see, correct, move or delete what I have about you, or to ask me to stop or limit how I use it. You can also take back your consent at any time by unsubscribing. If you think I got something wrong, you can complain to your data protection authority. In Portugal that's the <a href="https://www.cnpd.pt">CNPD</a>.</p>

      <p>Last updated on 31 December 2026.</p>
    </div>
  </div>
</template>

<style scoped>
.privacy {
  padding-block: 72px 96px;
}

.page-title {
  margin-bottom: 32px;
}
</style>
