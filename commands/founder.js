const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('founder')
    .setDescription('Founder vision & expectations'),

  async execute(interaction) {
    await interaction.reply({
      content:
        "**Founder Note:**\n" +
        "This is an early-stage startup in exploration mode.\n" +
        "No fixed hours, no salary until funding.\n" +
        "Think, experiment, and build together 🚀",
      ephemeral: false
    });
  }
};
