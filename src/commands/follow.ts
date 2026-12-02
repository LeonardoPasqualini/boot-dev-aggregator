import { readConfig } from "../config.js";
import { createFeedFollow } from "../lib/db/queries/feedFollows.js";
import { findFeedByUrl } from "../lib/db/queries/feeds.js";
import { getUser } from "../lib/db/queries/users.js";


export async function handlerFollow(cmdName: string, ...args: string[]) { 
  if(args.length === 0) {
    throw new Error("follow command expect a single argument, the feed's url");
  }
  const url = args[0];
  const config = readConfig();
  if(!config || config.currentUserName === undefined) {
    throw new Error("follow command could not read config file or no user are logged in");
  }
  
  const user = await getUser(config.currentUserName);
  if(!user) throw new Error("user not found");

  const feed = await findFeedByUrl(url);
  if(!feed) throw new Error("feed not found");

  const followFeed = await createFeedFollow(user.id, feed.id);
  if(!followFeed) throw new Error("Could not create feed");

  console.log(`${followFeed.user_name} starts following ${followFeed.feed_name}`);
}