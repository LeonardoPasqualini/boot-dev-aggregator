import { handlerAgg } from "./commands/agg.js";
import { handlerBrowse } from "./commands/browse.js";
import { CommandsRegistry, registerCommand, runCommand } from "./commands/commandHandler.js";
import { handlerAddFeed, handlerFeeds } from "./commands/feeds.js";
import { handlerFollow } from "./commands/follow.js";
import { handlerFollowing } from "./commands/following.js";
import { handlerLogin } from "./commands/login.js";
import { middlewareLoggedIn } from "./commands/middleware/loggedIn.js";
import { handlerUnfollow } from "./commands/unfollow.js";
import { handlerRegister, handlerReset, handlerUsers } from "./commands/users.js";


async function main() {
  const commands = initializeCommands();
  
  const cleanArgs = process.argv.slice(2)

  if(cleanArgs.length === 0) {
    console.log("Not enough arguments were provided.");
    process.exit(1);
  }

  const cmdName = cleanArgs[0];
  const args = cleanArgs.slice(1)

  try {
    await runCommand(commands, cmdName, ...args);
  } catch (err) {
    console.log((err as Error).message);
    process.exit(1);
  }
  process.exit(0);

}
function initializeCommands() {
  const commands: CommandsRegistry = {}
  registerCommand(commands, "login", handlerLogin);
  registerCommand(commands, "register", handlerRegister);
  registerCommand(commands, "reset", handlerReset);
  registerCommand(commands, "users", handlerUsers);
  registerCommand(commands, "agg", handlerAgg);
  registerCommand(commands, "addfeed", middlewareLoggedIn(handlerAddFeed));
  registerCommand(commands, "feeds", handlerFeeds);
  registerCommand(commands, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(commands, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(commands, "unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(commands, "browse", middlewareLoggedIn(handlerBrowse));
  
  return commands;
}

main();