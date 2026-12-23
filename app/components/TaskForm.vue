<script setup lang="ts">
import { ref } from "vue";

const props = withDefaults(
    defineProps<{
        initialTitle?: string;
        initialDescription?: string;
        submitLabel?: string;
    }>(),
    {
        initialTitle: "",
        initialDescription: "",
        submitLabel: "Add Task",
    },
);

const emit = defineEmits<{
    submit: [data: { title: string; description: string }];
}>();

const title = ref(props.initialTitle);
const description = ref(props.initialDescription);

const handleSubmit = () => {
    if (!title.value.trim() || !description.value.trim()) {
        return;
    }

    emit("submit", {
        title: title.value.trim(),
        description: description.value.trim(),
    });

    title.value = "";
    description.value = "";
};
</script>

<template>
    <form
        @submit.prevent="handleSubmit"
        class="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
    >
        <div>
            <label
                for="title"
                class="mb-2 block text-sm font-medium text-slate-700"
            >
                Task Title
            </label>

            <input
                id="title"
                v-model="title"
                type="text"
                placeholder="Enter task title"
                class="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
            />
        </div>

        <div>
            <label
                for="description"
                class="mb-2 block text-sm font-medium text-slate-700"
            >
                Description
            </label>

            <textarea
                id="description"
                v-model="description"
                rows="4"
                placeholder="Enter task description"
                class="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-500"
            />
        </div>

        <button
            type="submit"
            class="rounded-lg bg-slate-900 px-5 py-3 cursor-pointer text-sm font-medium text-white transition hover:bg-slate-700"
        >
            {{ submitLabel }}
        </button>
    </form>
</template>
