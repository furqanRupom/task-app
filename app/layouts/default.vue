<template>
    <div class="flex min-h-screen flex-col">
        <Navbar />

        <main class="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
            <slot />
        </main>

        <Footer />
    </div>
</template>
