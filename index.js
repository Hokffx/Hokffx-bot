const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder
} = require('discord.js');

// ✅ FIXED INTENTS
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// 🔐 CONFIG (your values already good)
const ADMIN_ID = "1366765330323607552";
const LOG_CHANNEL_ID = "1485969701757653002";
const ACCESS_LINK = "https://benevolent-bublanina-b949b0.netlify.app/";
const QR_IMAGE = "https://cdn.discordapp.com/attachments/1485969701757653002/1486005615536115762/IMG_9338.png";
const THUMBNAIL = "https://cdn.discordapp.com/attachments/1485969701757653002/1486006888498724915/Picsart_26-03-24_16-29-36-643.jpg";

client.once('ready', () => {
  console.log('Hokffx Shop Bot Online 🚀');
});

// STORE PANEL
client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === "!panel") {
    const embed = new EmbedBuilder()
      .setTitle('🛒 Hokffx Store')
      .setDescription('Click below to buy I Phone Auxilio')
      .setThumbnail(THUMBNAIL);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('buy')
        .setLabel('Buy Now')
        .setStyle(ButtonStyle.Success)
    );

    message.channel.send({ embeds: [embed], components: [row] });
  }
});

// BUTTON SYSTEM
client.on('interactionCreate', async interaction => {
  if (!interaction.isButton()) return;

  // STEP 1
  if (interaction.customId === 'buy') {
    const embed = new EmbedBuilder()
      .setTitle('📱 I Phone Auxilio')
      .setThumbnail(THUMBNAIL)
      .setDescription(`
• Aim Lock  
• No Recoil  
• Aim 2x  
• Aimbot Neck  
      `);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('premium')
        .setLabel('Premium')
        .setStyle(ButtonStyle.Primary)
    );

    await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
  }

  // STEP 2
  if (interaction.customId === 'premium') {
    const embed = new EmbedBuilder()
      .setTitle('💎 Premium Purchase')
      .setDescription(`
📱 I Phone Auxilio  

💸 Price: $6.30  
      `);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('pay')
        .setLabel('Pay Now')
        .setStyle(ButtonStyle.Success)
    );

    await interaction.update({ embeds: [embed], components: [row] });
  }

  // STEP 3
  if (interaction.customId === 'pay') {
    const embed = new EmbedBuilder()
      .setTitle('💳 Payment')
      .setDescription('Scan Binance QR and send screenshot')
      .setImage(QR_IMAGE);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('confirm')
        .setLabel('Request Approval')
        .setStyle(ButtonStyle.Secondary)
    );

    await interaction.update({ embeds: [embed], components: [row] });
  }

  // STEP 4
  if (interaction.customId === 'confirm') {
    const logChannel = client.channels.cache.get(LOG_CHANNEL_ID);

    if (!logChannel) {
      return interaction.reply({
        content: "❌ Log channel not found",
        ephemeral: true
      });
    }

    const embed = new EmbedBuilder()
      .setTitle('🧾 New Payment Request')
      .setDescription(`
👤 Buyer: ${interaction.user.tag}  
💸 Product: I Phone Auxilio  
💰 Price: $6.30  
      `);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`approve_${interaction.user.id}`)
        .setLabel('Approve')
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId(`reject_${interaction.user.id}`)
        .setLabel('Reject')
        .setStyle(ButtonStyle.Danger)
    );

    logChannel.send({ embeds: [embed], components: [row] });

    await interaction.reply({
      content: "✅ Payment request sent to admin",
      ephemeral: true
    });
  }

  // APPROVE
  if (interaction.customId.startsWith('approve_')) {
    if (interaction.user.id !== ADMIN_ID) {
      return interaction.reply({ content: "❌ Not allowed", ephemeral: true });
    }

    const userId = interaction.customId.split('_')[1];
    const buyer = await client.users.fetch(userId);

    const embed = new EmbedBuilder()
      .setTitle('✅ Payment Confirmed')
      .setDescription(`
🔓 Access Link:
${ACCESS_LINK}

   Thanks for purchasing Auxilio

💸 $6.30
      `);

    await buyer.send({ embeds: [embed] });

    await interaction.update({
      content: "✅ Approved & Delivered",
      embeds: [],
      components: []
    });
  }

  // REJECT
  if (interaction.customId.startsWith('reject_')) {
    if (interaction.user.id !== ADMIN_ID) {
      return interaction.reply({ content: "❌ Not allowed", ephemeral: true });
    }

    await interaction.update({
      content: "❌ Payment Rejected",
      embeds: [],
      components: []
    });
  }
});

// ✅ FINAL FIX
client.login(process.env.TOKEN);
