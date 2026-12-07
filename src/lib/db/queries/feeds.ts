import { eq, sql } from "drizzle-orm";
import { db } from "../index.js";
import { Feed, feeds, users } from "../schema.js";


export async function createFeed(name: string, url: string, user_id: string) {
  const [result] = await db.insert(feeds).values({ 
    name: name,
    url: url,
    user_id: user_id
  }).returning();
  return result;
}

export async function listFeeds() {
  const result = await db.select({
    feedName: feeds.name,
    feedUrl: feeds.url,
    userName: users.name
  }).from(feeds).leftJoin(users, eq(feeds.user_id, users.id));

  return result;
}

export async function findFeedByUrl(url: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
  return result;
}

export async function findFeedById(feedId: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.id, feedId));
  return result;
}

export async function updateFeed(feed: Feed) {
  await db.update(feeds).set(
    {
      last_fetched_at: feed.last_fetched_at,
      updatedAt: feed.updatedAt
    })
    .where(eq(feeds.id, feed.id));
}

export async function getNextFeedToFetch() {
  const [feed] = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.last_fetched_at} ASC NULLS FIRST`)
    .limit(1);
  return feed;
}