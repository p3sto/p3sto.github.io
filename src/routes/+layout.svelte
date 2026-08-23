<script lang="ts">
    import "./layout.css";
    import favicon from "$lib/assets/favicon.svg";
    let { children } = $props();

    import Navbar from "$lib/components/Navbar.svelte";

    $effect(() => {
        interface Post {
            title: string;
            tags: string[] | undefined;
            date: Date;
            lastUpdated: Date;
            published: boolean;
            slug: string;
            href: string;
        }

        const getPostsMeta = () => {
            const paths = import.meta.glob("$lib/content/**/*.svx", { eager: true });

            for (const path in paths) {
                const file = paths[path];

                if (!file || typeof file !== "object" || !("metadata" in file)) {
                    continue;
                }

                const entry = path.replace("/src/lib/content", "").replace(".md", "");
                const metadata = file.metadata;
                console.log(entry);
                console.log(metadata);
            }
        };

        getPostsMeta();
    });
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<Navbar />

{@render children()}
