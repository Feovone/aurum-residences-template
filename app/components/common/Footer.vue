<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'

defineProps<{ disclaimer: string }>()

const site = useSite()
const bgUrl = `url(${usePublicUrl().asset('/images/bg-navy-beams.webp')})`
const footerRef = ref<HTMLElement | null>(null)
const lockupRef = ref<ComponentPublicInstance | null>(null)
const contactsRef = ref<HTMLElement | null>(null)
const legalRef = ref<HTMLElement | null>(null)

useCenterBetween({ rootRef: footerRef, topRef: lockupRef, targetRef: contactsRef, bottomRef: legalRef })
</script>

<template>
  <footer
    ref="footerRef"
    class="footer"
    data-tone="dark"
    data-snap-section
    data-scroll-reveal-start="top 40%"
  >
    <div class="bg" data-parallax-w aria-hidden="true"><div class="bg-img" data-parallax-img-in /></div>
    <div class="seg-pad top">
      <NuxtLink class="brand" to="/" aria-label="Aurum Residences, home">
        <IconLockup ref="lockupRef" class="lockup" />
      </NuxtLink>
      <nav class="social" aria-label="Social">
        <span class="t-label" data-scroll-reveal-type="p">Social</span>
        <ul class="list" data-scroll-reveal-group="link">
          <li v-for="item in site.social" :key="item.label">
            <a :href="item.href" target="_blank" rel="noopener noreferrer" data-scroll-reveal-type="link">
              <UiRollText :text="item.label" />
            </a>
          </li>
        </ul>
      </nav>
      <nav class="explore" aria-label="Explore">
        <span class="t-label" data-scroll-reveal-type="p">Explore</span>
        <ul class="list" data-scroll-reveal-group="link">
          <li v-for="item in site.nav" :key="item.href">
            <NuxtLink :to="item.href" data-scroll-reveal-type="link"><UiRollText :text="item.label" /></NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
    <div class="seg-pad contacts-row">
      <p ref="contactsRef" class="t-h3 contacts" data-scroll-reveal-group="link">
        <a :href="site.contacts.phoneHref" data-scroll-reveal-type="link"><UiRollText :text="site.contacts.phone" /></a>
        <br>
        <a :href="`mailto:${site.contacts.email}`" data-scroll-reveal-type="link"><UiRollText :text="site.contacts.email" /></a>
      </p>
    </div>
    <div class="seg-pad"><p class="disclaimer" data-scroll-reveal-type="p">{{ disclaimer }}</p></div>
    <div class="seg-pad">
      <div ref="legalRef" class="t-legal legal">
        <span class="legal-left">
          <span>{{ site.legal.copyright }}</span>
          <i aria-hidden="true">•</i>
          <NuxtLink class="link" :to="site.legal.privacyHref" target="_blank" rel="noopener noreferrer">{{ site.legal.privacyLabel }}</NuxtLink>
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
    background: var(--c-navy-fill);
    display: flex;
    flex-direction: column;
    isolation: isolate;
    min-height: calc(var(--svh) * 100);
    position: relative;
}
.bg[data-parallax-w] {
    inset: 0;
    position: absolute;
    z-index: -1;
}
.bg-img {
    background:
        radial-gradient(farthest-corner at 50% 50%, transparent 35%, rgba(3, 8, 30, 0.6) 100%),
        linear-gradient(#03081e4d, #03081e4d),
        linear-gradient(180deg, #03081e59, #03081e00 35%, #03081e26 60%, #03081e99),
        var(--c-navy-fill) v-bind(bgUrl) center 30% / cover no-repeat;
}
.top {
    align-content: start;
    display: grid;
    gap: 2.5rem 1rem;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    padding-top: 2.75rem;
}
@media (min-width: 1024px) {
    .top {
        -moz-column-gap: var(--seg-gap);
        column-gap: var(--seg-gap);
    }
}
@media (max-width: 1023px) {
    .top {
        grid-template-columns: 1fr 1fr;
        padding-top: 4rem;
    }
}
.brand {
    display: block;
    grid-column: 4 / span 6;
    justify-self: center;
}
@media (min-width: 1024px) {
    .brand {
        align-self: start;
        grid-row: 1;
    }
}
@media (max-width: 1023px) {
    .brand {
        grid-column: 1/-1;
    }
}
.lockup {
    display: block;
    height: 4.5rem;
    width: auto;
}
@media (max-width: 1023px) {
    .lockup {
        height: 3.5rem;
    }
}
.contacts-row {
    align-content: center;
    display: grid;
    flex: 1 0 auto;
    justify-items: center;
    padding-block: 6.5rem;
}
@media (max-width: 1023px) {
    .contacts-row {
        padding-block: 4rem;
    }
}
.contacts {
    color: var(--fg);
    font-size: 2.5rem;
    letter-spacing: 0.16em;
    line-height: 1.6;
    margin-right: -0.16em;
    text-align: center;
}
@media (max-width: 1023px) {
    .contacts {
        font-size: min(1.0625rem, (100vw - 2 * var(--seg-pad))/21);
        letter-spacing: 0.1em;
        margin-right: -0.1em;
    }
}
.explore {
    text-align: right;
}
@media (min-width: 1024px) {
    .explore {
        grid-column: 9/-1;
        grid-row: 1;
    }
}
.explore > span,
.social > span {
    display: block;
    line-height: 1;
}
.list {
    display: grid;
    font: 400 var(--t-caption)/1.5 var(--font-display);
    gap: 0.5rem;
    letter-spacing: 0.1em;
    margin-top: 1.5rem;
    text-transform: uppercase;
}
.explore .router-link-exact-active {
    pointer-events: none;
}
.explore .router-link-exact-active > :deep(*) {
    opacity: 0.4;
}
.disclaimer {
    color: var(--c-w60);
    font: 400 0.6875rem/1.6 var(--font-display);
    letter-spacing: 0.03em;
    max-width: 120ch;
    padding: var(--s-lab) 0 1rem;
}
@media (max-width: 1023px) {
    .disclaimer {
        font: 400 0.625rem/1.6 var(--font-display);
    }
}
.legal {
    align-items: flex-end;
    border-top: 1px solid var(--line);
    color: var(--muted);
    display: flex;
    flex-direction: row;
    gap: 0.5rem 1.5rem;
    margin-inline: calc(var(--seg-pad) * -1);
    padding-block: 1.5rem 2.5rem;
    padding-inline: var(--seg-pad);
}
@media (min-width: 1024px) {
    .legal {
        flex-wrap: wrap;
        justify-content: space-between;
    }
}
@media (max-width: 1023px) {
    .legal {
        align-items: end;
        display: grid;
        flex-direction: column;
        gap: 1rem;
        grid-template-columns: minmax(0, 1fr) auto;
    }
}
.legal-left {
    align-items: center;
    display: flex;
    flex-direction: row;
    gap: 0.5rem 1.5rem;
}
@media (min-width: 1024px) {
    .legal-left {
        flex-wrap: wrap;
    }
}
@media (max-width: 1023px) {
    .legal-left {
        align-items: flex-start;
        display: contents;
        flex-direction: column;
        gap: 1rem;
    }
}
.legal-left > i {
    display: inline;
    font-size: 0.7em;
    font-style: normal;
    opacity: 0.6;
}
@media (max-width: 1023px) {
    .legal-left > i {
        display: none;
    }
}
.link {
    transition: color var(--dur-s) var(--custom-ease-out);
}
@media (min-width: 1024px) and (hover: hover) {
    .link:hover {
        color: var(--fg);
    }
}
@media (max-width: 1023px) {
    .legal-left {
        align-items: flex-start;
        display: contents;
        flex-direction: column;
        gap: 1rem;
    }
}
.legal-left > i {
    display: inline;
    font-size: 0.7em;
    font-style: normal;
    opacity: 0.6;
}
@media (max-width: 1023px) {
    .legal-left > i {
        display: none;
    }
}
.link {
    transition: color var(--dur-s) var(--custom-ease-out);
}
@media (min-width: 1024px) and (hover: hover) {
    .link:hover {
        color: var(--fg);
    }
}
.credit {
    display: inline-grid;
    gap: 0.25rem;
    justify-items: end;
}
@media (max-width: 1023px) {
    .credit {
        grid-column: 2;
        justify-items: end;
    }
}
.credit > span {
    color: var(--muted);
    font: 400 0.625rem/.75rem var(--font-display);
    letter-spacing: 0.4em;
    text-transform: uppercase;
}
@media (min-width: 1024px) {
    .credit > span {
        margin-right: -0.4em;
    }
}
@media (max-width: 1023px) {
    .credit > span {
        margin-right: -0.4em;
    }
}
@media (max-width: 1023px) {
    .legal-left > :deep(:first-child) {
        grid-column: 1/-1;
    }
}
@media (min-width: 1024px) {
    .social {
        grid-column: 1 / span 3;
        grid-row: 1;
    }
}
</style>
