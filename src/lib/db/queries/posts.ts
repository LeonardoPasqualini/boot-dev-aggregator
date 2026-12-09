import { db } from "../index.js";
import { eq, desc, sql } from "drizzle-orm";
import { CreatePost, feedFollows, feeds, Post, posts } from "../schema.js";

export async function createPost(newPost: CreatePost ) {
  const [result] = await db.insert(posts).values(newPost).returning();
  return result;
}

export async function getPostsForUser (userId: string, limit: number) {
  const result = await db.select({
    postId: posts.id,
    createdAt: posts.createdAt,
    title: posts.title,
    url: posts.url,
    description: posts.description,
    publishedAt: posts.publishedAt,
    feedName: feeds.name
  })
    .from(posts)
    .innerJoin(feedFollows, eq(feedFollows.feed_id, posts.feedId))
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .where(
      eq(feedFollows.user_id, userId),
    )
    .orderBy(sql`${posts.publishedAt} DESC NULLS LAST`)
    .limit(limit);
    
  return result;
}