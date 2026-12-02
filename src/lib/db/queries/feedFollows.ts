import { db } from "../index.js";
import { and, eq } from "drizzle-orm";
import { feedFollows, feeds, users } from "../schema.js";
import { getUser } from "./users.js";

export async function createFeedFollow(userId: string, feedId: string) {
  const [exist] = await db.select()
      .from(feedFollows)
      .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
      .innerJoin( users, eq(feedFollows.user_id, users.id))
      .where(
        and(
          eq(feedFollows.feed_id, userId), 
          eq(feedFollows.user_id, feedId),
        ),
      )
  console.log(exist)
  console.log("User ID: ", userId);
  console.log("feed ID: ", feedId);
  const [newFeedFollow] = await db.insert(feedFollows).values({
    user_id: userId,
    feed_id: feedId
  }).returning();

  const [result] = await db.select({
    feed_follow_id: feedFollows.id,
    created_at: feedFollows.createdAt,
    updated_at: feedFollows.updatedAt,
    feed_name: feeds.name,
    user_name: users.name
  })
  .from(feedFollows)
  .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
  .innerJoin( users, eq(feedFollows.user_id, users.id))
  .where(
    and(
      eq(feedFollows.feed_id, newFeedFollow.feed_id), 
      eq(feedFollows.user_id, newFeedFollow.user_id),
    ),
  )

  return result;
}

export async function getFeedFollowsForUser(username: string) {
  const user = await getUser(username);

  const result = await db.select({
    feed_name: feeds.name,
  })
  .from(feedFollows)
  .innerJoin(feeds, eq(feedFollows.feed_id, feeds.id))
  .where(
    and(
      eq(feedFollows.user_id, user.id),
    ),
  )

  return result;
}