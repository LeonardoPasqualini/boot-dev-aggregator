import { Feed, FeedFollow, feeds, User } from "./lib/db/schema.js";

export function printFeed(feed: Feed, user: User) {
  console.log(user.name, ":");
  console.log(`\t- ${feed.name} - ${feed.url}`);
}

export function printFeedFollow(follows: {feed_name: string}[], username: string) {
  console.log(`${username} follows: `);
  if(follows.length == 0) {
    console.log(`\t No feed`);
    return;
  }
  for (let follow of follows) {
    console.log(`\t- ${follow.feed_name}`);
  }
}