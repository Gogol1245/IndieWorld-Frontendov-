<script setup>
import { RouterLink } from 'vue-router'
defineProps({ eyebrow: String, title: String, accent: String, link: String, to: String })
</script>
<template><div class="section-heading"><div><span class="eyebrow">{{ eyebrow }}</span><h2>{{ title }} <em>{{ accent }}</em> <span>✦</span></h2></div><RouterLink class="text-link" :to="to">{{ link }} <span>→</span></RouterLink></div></template>


