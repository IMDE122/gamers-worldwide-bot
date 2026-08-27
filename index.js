require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName("start")
    .setDescription("Start your Gamers Worldwide journey"),

  new SlashCommandBuilder()
    .setName("profile")
    .setDescription("View your Gamers Worldwide profile"),

  new SlashCommandBuilder()
    .setName("daily")
    .setDescription("Claim your daily GW Coins"),

  new SlashCommandBuilder()
    .setName("work")
    .setDescription("Work to earn GW Coins and XP"),

  new SlashCommandBuilder()
    .setName("leaderboard")
    .setDescription("View the top Gamers Worldwide players")
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

async function registerCommands() {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands }
  );

  console.log("Slash commands registered.");
}

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "start") {
    await interaction.reply(
      `🎮 Welcome to **Gamers Worldwide**, ${interaction.user}!`
    );
  }

  if (interaction.commandName === "profile") {
    await interaction.reply(
      `👤 **${interaction.user.username}**\n⭐ Level: 1\n✨ XP: 0\n🪙 GW Coins: 100`
    );
  }

  if (interaction.commandName === "daily") {
    await interaction.reply("🎁 Daily reward: **100 GW Coins!**");
  }

  if (interaction.commandName === "work") {
    await interaction.reply("💼 You worked hard and earned **25 GW Coins + 10 XP!**");
  }

  if (interaction.commandName === "leaderboard") {
    await interaction.reply("🏆 **Gamers Worldwide Leaderboard**\n\nNo players yet!");
  }
});

(async () => {
  try {
    await registerCommands();
    await client.login(process.env.DISCORD_TOKEN);
  } catch (error) {
    console.error(error);
  }
})();
