type PostMeta = {
    title: string;
    date: string;
    slug: string;
    href: string;
    description?: string;
    lastUpdated?: string;
    tags?: string[];
    published?: boolean;
};

type PostModule = {
    metadata: PostMeta;
};

export const getPostsMeta = () => {
    let posts: PostMeta[] = [];
    const paths = import.meta.glob<PostModule>("$lib/content/**/*.md", { eager: true });

    for (const path in paths) {
        const file = paths[path];

        if (!file || typeof file !== "object" || !("metadata" in file)) {
            continue;
        }

        const entry = path.replace("/src/lib/content", "").replace(".md", "");
        const meta = file.metadata;

        posts.push({
            title: meta.title,
            date: meta.date,
            slug: entry,
            href: `/blog${entry}`,
            description: meta.description ?? "",
            lastUpdated: meta.lastUpdated ?? meta.date,
            published: meta.published ?? false,
            tags: meta.tags ?? [],
        });
    }
    return posts;
};
