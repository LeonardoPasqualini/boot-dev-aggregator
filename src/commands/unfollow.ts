import { deleteFeedFollow } from "../lib/db/queries/feedFollows.js";
import { findFeedByUrl } from "../lib/db/queries/feeds.js";
import { User } from "../lib/db/schema.js";

 
export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) { 
  if(args.length === 0) {
    throw new Error("unfollow command expect a single argument, the feed's url");
  }
  const url = args[0];

  const feed = await findFeedByUrl(url);
  if(!feed) throw new Error("feed not found");

  await deleteFeedFollow(user.id, feed.id);

  console.log(`${feed.url} unfollowed`);

}