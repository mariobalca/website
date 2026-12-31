<script setup lang="ts">
import { createSignupForm, SIGNUP_MESSAGES, type SignupOutcome } from '@tamable/blog-kit/signup-form'

const signup = createSignupForm('/api/newsletter')
const id = useId()
const open = ref(false)
const busy = ref(false)
const email = ref('')
const leaveEmpty = ref('')
const outcome = ref<SignupOutcome | null>(null)

// Shows only while signups are open for the site in Tamable, which it asks when the page opens.
onMounted(async () => {
  open.value = await signup.load()
})

async function submit() {
  busy.value = true
  outcome.value = null
  outcome.value = await signup.submit({ email: email.value, website: leaveEmpty.value })
  busy.value = false
}
</script>

<template>
  <section v-if="open" class="signup" :aria-labelledby="`${id}-title`">
    <h2 :id="`${id}-title`" class="title">
      Get new posts by email
    </h2>
    <p class="text">
      Each new post, in your inbox. Unsubscribe whenever you like. <NuxtLink to="/privacy#email">How I use your address</NuxtLink>.
    </p>
    <form v-if="outcome !== 'sent'" class="form" @submit.prevent="submit">
      <label class="visually-hidden" :for="`${id}-email`">Your email address</label>
      <input :id="`${id}-email`" v-model="email" class="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="254" required>
      <!-- Only scripts fill this in. -->
      <span class="visually-hidden" aria-hidden="true">
        <input v-model="leaveEmpty" name="leave-empty" type="text" tabindex="-1" autocomplete="off">
      </span>
      <button class="button" type="submit" :disabled="busy">
        {{ busy ? 'Sending…' : 'Subscribe' }}
      </button>
    </form>
    <p class="message" role="status">
      {{ outcome ? SIGNUP_MESSAGES[outcome] : '' }}
    </p>
  </section>
</template>

<style scoped>
.signup {
  padding: 28px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.title {
  margin: 0 0 6px;
  font-size: 20px;
  font-weight: 600;
  color: var(--heading);
}

.text {
  margin: 0;
  color: var(--text-soft);
}

.form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.email {
  flex: 1 1 220px;
  min-width: 0;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: var(--bg);
  color: var(--text);
  font: inherit;
}

.email::placeholder {
  color: var(--muted);
}

.button {
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 8px;
  background: var(--accent-fill);
  color: var(--on-accent);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
}

.button:disabled {
  opacity: 0.6;
  cursor: default;
}

.message {
  margin: 14px 0 0;
  color: var(--text-body);
}

.message:empty {
  display: none;
}
</style>
