import { deleteFeedFollow } from "../lib/db/queries/feedFollows.js";
import { findFeedByUrl } from "../lib/db/queries/feeds.js";
import { User } from "../lib/db/schema.js";

 
export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) { 
  if(args.length === 0) {
    throw new Error(`usage: ${cmdName} <feed_url>`);
  }
  const url = args[0];

  const feed = await findFeedByUrl(url);
  if(!feed) throw new Error(`feed not found for url: ${url}`);

  const result = await deleteFeedFollow(user.id, feed.id);
  if (!result) {
    throw new Error(`Failed to unfollow feed: ${url}`);
  }

  console.log(`${feed.url} unfollowed`);

}