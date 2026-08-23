<script>
    import Icon from "@iconify/svelte";
</script>

<nav class="navbar bg-gruvbox-bg-h">
    <h1 class="font-mono text-3xl">PastaBytes</h1>

    <a class="ml-auto" href="https://github.com/p3sto" aria-label="github">
        <Icon class=" hover:text-gruvbox-yellow" width={`var(--size)`} icon="fa7-brands:github" />
    </a>
</nav>

<style>
    .navbar {
        --size: 2.5rem;
        padding: 2rem 4rem;
        display: flex;
        flex-direction: row;
        align-items: center;
    }
</style>
