import { createFeedFollow } from "../lib/db/queries/feedFollows.js";
import { findFeedByUrl } from "../lib/db/queries/feeds.js";
import { User } from "../lib/db/schema.js";


export async function handlerFollow(cmdName: string, user: User, ...args: string[]) { 
  if(args.length === 0) {
    throw new Error("follow command expect a single argument, the feed's url");
  }
  const url = args[0];

  const feed = await findFeedByUrl(url);
  if(!feed) throw new Error("feed not found");

  const followFeed = await createFeedFollow(user.id, feed.id);
  if(!followFeed) throw new Error("Could not create feed");

  console.log(`${followFeed.user_name} starts following ${followFeed.feed_name}`);
}