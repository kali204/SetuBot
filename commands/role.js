const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('role')
    .setDescription('Choose your role')
    .addStringOption(option =>
      option
        .setName('type')
        .setDescription('Select your role')
        .setRequired(true)
        .addChoices(
          { name: 'R&D', value: 'rd' },
          { name: 'Marketing', value: 'marketing' }
        )
    ),

  async execute(interaction) {
    const roleType = interaction.options.getString('type');
    const guild = interaction.guild;
    const member = interaction.member;

    let roleName = roleType === 'rd' ? 'R&D' : 'Marketing';
    const role = guild.roles.cache.find(r => r.name === roleName);

    if (!role) {
      return interaction.reply({
        content: `❌ Role "${roleName}" not found.`,
        ephemeral: true
      });
    }

    await member.roles.add(role);

    await interaction.reply({
      content: `✅ You’ve been assigned the **${roleName}** role.`,
      ephemeral: true
    });
  }
};
