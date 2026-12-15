<script setup>
defineProps({ eyebrow: String, title: String, accent: String, description: String })
</script>
<template><header class="page-heading"><div class="page-kicker">✦ {{ eyebrow }}</div><h1>{{ title }} <em>{{ accent }}</em></h1><p class="page-lead">{{ description }}</p></header></template>


