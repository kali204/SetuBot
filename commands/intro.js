const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('intro')
    .setDescription('How to introduce yourself'),

  async execute(interaction) {
    await interaction.reply({
      content:
        "👋 **Welcome!**\nPlease introduce yourself:\n" +
        "• Your background\n" +
        "• Which idea excites you most\n" +
        "• What you want to learn 🚀",
      ephemeral: false
    });
  }
};
