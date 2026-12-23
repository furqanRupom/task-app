<script setup lang="ts">
import type { ITask } from "~/data";

defineProps<{
    task: ITask;
}>();

const emit = defineEmits<{
    delete: [id: number];
    toggle: [id: number];
    edit: [task: ITask];
}>();
</script>

<template>
    <div class="rounded-xl border border-slate-200 bg-white p-6">
        <div class="mb-4 flex items-center justify-between">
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

        <h3 class="text-lg font-semibold text-slate-900">
            {{ task.title }}
        </h3>

        <p class="mt-2 min-h-12 text-sm leading-6 text-slate-500">
            {{ task.description }}
        </p>

        <div class="mt-6 flex flex-wrap items-center gap-3">
            <NuxtLink
                :to="`/tasks/${task.id}`"
                class="text-sm font-medium text-slate-700 hover:underline cursor-pointer"
            >
                View Details
            </NuxtLink>

            <button
                @click="emit('edit', task)"
                class="text-sm font-medium text-blue-600 hover:underline cursor-pointer"
            >
                Edit
            </button>

            <button
                @click="emit('toggle', task.id)"
                class="text-sm font-medium text-green-600 hover:underline cursor-pointer"
            >
                {{ task.isCompleted ? "Mark Pending" : "Complete" }}
            </button>

            <button
                @click="emit('delete', task.id)"
                class="text-sm font-medium text-red-600 hover:underline cursor-pointer"
            >
                Delete
            </button>
        </div>
    </div>
</template>
