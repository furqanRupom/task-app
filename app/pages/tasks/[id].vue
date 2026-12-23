<script setup lang="ts">
const route = useRoute();
const { tasks, toggleTask } = useTasks();

const task = computed(() =>
    tasks.value.find((item) => item.id === Number(route.params.id)),
);
</script>

<template>
    <section class="space-y-8">
        <Breadcrumbs
            :items="[
                { label: 'All Tasks', href: '/tasks' },
                { label: 'Task Details' },
            ]"
        />

        <div
            v-if="!task"
            class="rounded-xl border border-slate-200 bg-white p-10 text-center"
        >
            <h1 class="text-2xl font-bold text-slate-900">Task Not Found</h1>

            <p class="mt-2 text-sm text-slate-500">
                The task you're looking for doesn't exist.
            </p>

            <NuxtLink
                to="/tasks"
                class="mt-5 inline-block rounded-lg bg-slate-900 px-5 py-3 text-sm text-white hover:bg-slate-700"
            >
                Back to Tasks
            </NuxtLink>
        </div>

        <div v-else class="rounded-xl border border-slate-200 bg-white p-8">
            <div class="flex items-center justify-between">
                <span
                    class="rounded-full px-3 py-1 text-xs font-medium"
                    :class="
                        task.isCompleted
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                    "
                >
                    {{ task.isCompleted ? "Completed" : "Pending" }}
                </span>

                <span class="text-sm text-slate-400"> #{{ task.id }} </span>
            </div>

            <h1 class="mt-6 text-3xl font-bold text-slate-900">
                {{ task.title }}
            </h1>

            <p class="mt-4 leading-7 text-slate-500">
                {{ task.description }}
            </p>

            <div class="mt-8 flex flex-wrap gap-3">
                <button
                    @click="toggleTask(task.id)"
                    class="rounded-lg bg-slate-900 cursor-pointer px-5 py-3 text-sm font-medium text-white hover:bg-slate-700"
                >
                    {{
                        task.isCompleted
                            ? "Mark as Pending"
                            : "Mark as Completed"
                    }}
                </button>

                <NuxtLink
                    to="/tasks"
                    class="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                    Back to Tasks
                </NuxtLink>
            </div>
        </div>
    </section>
</template>
