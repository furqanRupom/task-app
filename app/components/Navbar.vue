<template>
    <header class="border-b border-slate-200 bg-white">
        <nav
            class="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"
        >
            <NuxtLink to="/" class="text-xl font-bold text-slate-900">
                TaskApp
            </NuxtLink>

            <div class="flex items-center gap-6 text-sm font-medium">
                <NuxtLink to="/" class="text-slate-600 hover:text-slate-900">
                    Home
                </NuxtLink>

                <NuxtLink
                    to="/tasks"
                    class="text-slate-600 hover:text-slate-900"
                >
                    All Tasks
                </NuxtLink>
            </div>
        </nav>
    </header>
</template>
