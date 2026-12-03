import { getFeedFollowsForUser } from "../lib/db/queries/feedFollows.js";
import { User } from "../lib/db/schema.js";
import { printFeedFollow } from "../printFeed.js";


export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) { 
  
  const feeds = await getFeedFollowsForUser(user.name);

  printFeedFollow(feeds, user.name)
}