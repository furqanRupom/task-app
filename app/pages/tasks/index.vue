<script setup lang="ts">
import { ref } from "vue";
import type { ITask } from "~/data";

const { tasks, addTask, updateTask, deleteTask, toggleTask } = useTasks();

const editingTask = ref<ITask | null>(null);

const handleSubmit = (data: Pick<ITask, "title" | "description">) => {
    if (editingTask.value) {
        updateTask(editingTask.value.id, data);
        editingTask.value = null;
    } else {
        addTask(data);
    }
};

const handleDelete = (id: number) => {
    deleteTask(id);

    if (editingTask.value?.id === id) {
        editingTask.value = null;
    }
};
</script>

<template>
    <section class="space-y-8">
        <Breadcrumbs :items="[{ label: 'All Tasks' }]" />

        <!-- Page Heading -->
        <div class="text-center">
            <h1 class="text-2xl font-bold text-slate-900">All Tasks</h1>

            <p class="mt-1 text-sm text-slate-500">
                Create and manage your tasks in one place.
            </p>
        </div>

        <!-- Task Form -->
        <div class="space-y-4">
            <h2 class="text-lg font-semibold text-slate-900 text-center">
                {{ editingTask ? "Edit Task" : "Create New Task" }}
            </h2>

            <TaskForm
                :key="editingTask?.id ?? 'new'"
                :initial-title="editingTask?.title ?? ''"
                :initial-description="editingTask?.description ?? ''"
                :submit-label="editingTask ? 'Update Task' : 'Add Task'"
                @submit="handleSubmit"
            />

            <button
                v-if="editingTask"
                @click="editingTask = null"
                class="text-sm text-red-500 hover:underline cursor-pointer"
            >
                Cancel Editing
            </button>
        </div>

        <!-- Task List -->
        <div class="space-y-5">
            <div class="flex items-center justify-between">
                <h2 class="text-lg font-semibold text-slate-900">Your Tasks</h2>

                <span class="text-sm text-slate-500">
                    {{ tasks.length }} Tasks
                </span>
            </div>

            <div
                v-if="tasks.length === 0"
                class="rounded-xl border border-dashed border-slate-300 p-10 text-center"
            >
                <h3 class="font-semibold text-slate-800">No Tasks Found</h3>

                <p class="mt-2 text-sm text-slate-500">
                    Create your first task using the form above.
                </p>
            </div>

            <div v-else class="grid gap-5 sm:grid-cols-2">
                <TaskCard
                    v-for="task in tasks"
                    :key="task.id"
                    :task="task"
                    @delete="handleDelete"
                    @toggle="toggleTask"
                    @edit="editingTask = $event"
                />
            </div>
        </div>
    </section>
</template>
