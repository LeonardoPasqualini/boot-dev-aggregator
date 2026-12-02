import { readConfig } from "../config.js";
import { getFeedFollowsForUser } from "../lib/db/queries/feedFollows.js";
import { getUser } from "../lib/db/queries/users.js";
import { printFeedFollow } from "../printFeed.js";


export async function handlerFollowing(cmdName: string, ...args: string[]) { 
  const config = readConfig();
  if(!config || config.currentUserName === undefined) {
    throw new Error("following command could not read config file or no user are logged in");
  }

  const user = await getUser(config.currentUserName);
  if(!user) throw new Error("user not found");
  const feeds = await getFeedFollowsForUser(user.name);

  printFeedFollow(feeds, user.name)
}