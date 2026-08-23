<script>
    const colors = [
        "--light-0",
        "--light-1",
        "--light-2",
        "--light-3",
        "--light-4",
        "--light-5",
        "--gray",
        "--dark-0",
        "--dark-1",
        "--dark-2",
        "--dark-3",
        "--dark-4",
        "--dark-5",
        "--red",
        "--red-light",
        "--red-dark",
        "--green",
        "--green-light",
        "--green-dark",
        "--yellow",
        "--yellow-light",
        "--yellow-dark",
        "--blue",
        "--blue-light",
        "--blue-dark",
        "--purple",
        "--purple-light",
        "--purple-dark",
        "--aqua",
        "--aqua-light",
        "--aqua-dark",
        "--orange",
        "--orange-light",
        "--orange-dark",
    ];
</script>

<div class="px-20">
    <div class="grid grid-cols-4 gap-5">
        {#each colors as color}
            <div class="rounded-4xl p-10 aspect-square" style="background-color: var({color});">{color.slice(2)}</div>
        {/each}
    </div>
</div>
