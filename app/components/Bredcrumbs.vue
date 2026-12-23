<script setup lang="ts">
interface BreadcrumbItem {
    label: string;
    href?: string;
}

defineProps<{
    items: BreadcrumbItem[];
}>();
</script>

<template>
    <nav aria-label="Breadcrumb">
        <ol class="flex items-center gap-2 text-sm text-slate-500">
            <li>
                <NuxtLink to="/" class="hover:text-slate-900"> Home </NuxtLink>
            </li>

            <li
                v-for="(item, index) in items"
                :key="index"
                class="flex items-center gap-2"
            >
                <span class="text-slate-400">/</span>

                <NuxtLink
                    v-if="item.href"
                    :to="item.href"
                    class="hover:text-slate-900"
                >
                    {{ item.label }}
                </NuxtLink>

                <span v-else class="font-medium text-slate-900">
                    {{ item.label }}
                </span>
            </li>
        </ol>
    </nav>
</template>
