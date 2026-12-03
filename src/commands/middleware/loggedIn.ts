import { readConfig } from "../../config.js";
import { getUser } from "../../lib/db/queries/users.js";
import { CommandHandler, UserCommandHandler } from "../commandHandler.js";

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
  return async (cmdName: string, ...args: string[]) => {
    const currentUserName = readConfig().currentUserName
    if(currentUserName === undefined) {
      throw new Error("No user logged in");
    }
    const user = await getUser(currentUserName);
    if(!user) throw new Error("user not found");

    await handler(cmdName, user, ...args);
  }
}