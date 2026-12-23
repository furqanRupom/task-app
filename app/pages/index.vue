<script setup lang="ts">
const { tasks } = useTasks();

const completedTasks = computed(
    () => tasks.value.filter((task) => task.isCompleted).length,
);

const pendingTasks = computed(
    () => tasks.value.filter((task) => !task.isCompleted).length,
);
</script>

<template>
    <section
        class="flex min-h-[calc(100vh-160px)] flex-col justify-center space-y-16 py-12"
    >
        <!-- Hero Section -->
        <div class="mx-auto max-w-3xl space-y-6 text-center">
            <h1
                class="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl"
            >
                Organize Your Tasks.
                <span class="block text-slate-500"> Get Things Done. </span>
            </h1>

            <p
                class="mx-auto max-w-xl text-base leading-7 text-slate-500 sm:text-lg"
            >
                Create, manage, and track your tasks in one place. Stay
                organized and keep your day productive.
            </p>

            <div class="flex flex-wrap justify-center gap-4 pt-3">
                <NuxtLink
                    to="/tasks"
                    class="rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                    Manage Tasks
                </NuxtLink>

                <NuxtLink
                    to="/tasks"
                    class="rounded-lg border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                    View All Tasks
                </NuxtLink>
            </div>
        </div>

        <!-- Task Statistics -->
        <div class="mx-auto w-full max-w-4xl">
            <h2 class="mb-5 text-center text-lg font-semibold text-slate-900">
                Your Task Overview
            </h2>

            <div class="grid gap-5 sm:grid-cols-3">
                <div class="rounded-xl border border-slate-200 bg-white p-6">
                    <p class="text-sm text-slate-500">Total Tasks</p>
                    <h2 class="mt-2 text-3xl font-bold text-slate-900">
                        {{ tasks.length }}
                    </h2>
                </div>

                <div class="rounded-xl border border-slate-200 bg-white p-6">
                    <p class="text-sm text-slate-500">Completed</p>
                    <h2 class="mt-2 text-3xl font-bold text-green-600">
                        {{ completedTasks }}
                    </h2>
                </div>

                <div class="rounded-xl border border-slate-200 bg-white p-6">
                    <p class="text-sm text-slate-500">Pending</p>
                    <h2 class="mt-2 text-3xl font-bold text-amber-600">
                        {{ pendingTasks }}
                    </h2>
                </div>
            </div>
        </div>
    </section>
</template>
