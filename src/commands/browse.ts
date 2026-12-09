import { getPostsForUser } from "../lib/db/queries/posts.js";
import { User } from "../lib/db/schema.js";


export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) { 
  
  const limit = args[0] ?? 2;

  const posts = await getPostsForUser(user.id, Number(limit));

  if(posts.length === 0) console.log("nothing to show");

  for (let post of posts) {
    console.log(`* ${post.feedName}`)
    console.log(` - Title: ${post.title}`)
    console.log(` - URL: ${post.url}`)
    console.log(` - Description: ${post.description}`)
    console.log(` - Published At: ${post.publishedAt}`)
    console.log(` - Created At: ${post.createdAt}`)
    console.log()
  }
}