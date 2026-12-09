
import { fetchFeed } from "../fetchFeed.js"
import { findFeedById, getNextFeedToFetch, updateFeed } from "../lib/db/queries/feeds.js"
import { createPost } from "../lib/db/queries/posts.js";

export async function handlerAgg(cmdName: string, ...args: string[]) {
  if(args.length !== 1) {
    throw new Error(`usage: ${cmdName} <time_between_reqs>`);
  }
  const time_span = parseDuration(args[0])
  
  console.log(`Collecting feeds every ${args[0]}`);

  scrapeFeeds().catch((err) => {
    console.error(`Error scraping feeds: ${err instanceof Error ? err.message : err}`);
  });

  const interval = setInterval(() => {
    scrapeFeeds().catch((err) => {
      console.error(`Error scraping feeds: ${err instanceof Error ? err.message : err}`);
    });
  }, time_span);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });

}

async function markFeedFetched(feed_id: string) {
  const feed = await findFeedById(feed_id);
  if(!feed) {
    throw new Error(`Could not find feed: ${feed_id}`);
  }
  const now = new Date();
  feed.updatedAt = now;
  feed.last_fetched_at = now;

  await updateFeed(feed);
}

async function scrapeFeeds() {
  const nextFeed = await getNextFeedToFetch();
  if(!nextFeed) {
    throw new Error(`Could not find next feed`);
  }
 
  const fetchedFeed = await fetchFeed(nextFeed.url)
  markFeedFetched(nextFeed.id);

  for(let item of fetchedFeed.channel.item) {
    createPost({
      url: item.link,
      title: item.title,
      description: item.description,
      publishedAt: parseDate(item.pubDate),
      feedId: nextFeed.id,
    })
  }
}

function parseDuration(durationStr: string) {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);
  if(match === null) {
    throw new Error(`time_between_reqs sould be like: 1s, 1m, 1h, etc.`);
  }
  const numberTime = Number(match[1]);

  switch (match[2]) {
    case "ms":
      return numberTime;
    case "s":
      return numberTime * 1000;
    case "m":
      return numberTime * 1000 * 60;
    case "h":
      return numberTime * 1000 * 60 * 60;
    default:
      throw new Error(`accepted magnetudes: ms, s, m, h`);
    
  }
}

function parseDate(strDate: string): Date | null {
  const date = new Date(strDate);

  if(Number.isNaN(date.getTime())){
    return null;
  }

  return date;
}