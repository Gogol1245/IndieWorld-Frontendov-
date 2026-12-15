<script setup>
import { RouterLink } from 'vue-router'
defineProps({ message: String, link: String, to: String })
</script>
<template><div class="empty-state">{{ message }}<br><RouterLink :to="to">{{ link }} →</RouterLink></div></template>


