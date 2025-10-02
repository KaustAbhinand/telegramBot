require("dotenv").config(); // load token from .env
const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

// Start command
bot.start((ctx) => ctx.reply("👋 Welcome! Type /play to play Pong."));

// /play command to launch the game
bot.command("play", (ctx) => {
  ctx.sendGame("pong"); // "pong" = short_name you registered in BotFather
});

// Launch the bot
bot.launch();

// Graceful stop for cloud hosting
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
