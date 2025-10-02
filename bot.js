const { Telegraf } = require("telegraf");

// Replace with your token from BotFather
const bot = new Telegraf("YOUR_BOT_TOKEN");

// Start command
bot.start((ctx) => ctx.reply("👋 Hello! Send me your symptoms."));

// Example: echo symptoms (later you can call your API here)
bot.on("text", async (ctx) => {
  const symptoms = ctx.message.text;
  // Here call your ML API with symptoms
  // Example response
  const response = `Disease: Flu (80%)\nTreatment: Rest, fluids, paracetamol`;
  await ctx.reply(response);
});

// Launch the bot
bot.launch();

// Graceful stop (for Heroku/Render etc.)
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
