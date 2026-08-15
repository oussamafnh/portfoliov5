/* eslint-disable @typescript-eslint/no-explicit-any */
import { MetadataRoute } from "next";
import posts from "./assets/blog.json";

const BASE_URL = "https://oussamafannah.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const blogEntries = (posts as any[]).map((post) => ({
        url: `${BASE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    return [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/blog`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/linktree`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.5,
        },
        ...blogEntries,
    ];
}