require('dotenv').config();
const { Client, GatewayIntentBits, Partials } = require('discord.js');

// Mengambil konfigurasi dari file .env
const TOKEN = process.env.DISCORD_TOKEN;
const MY_USER_ID = process.env.USER_ID;

// Inisialisasi client bot dengan intent yang dibutuhkan
// Kita butuh intent untuk membaca pesan (GuildMessages, DirectMessages, MessageContent)
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates // Ditambahkan untuk fitur musik
    ],
    partials: [Partials.Channel, Partials.Message] // Diperlukan agar bisa membaca DM
});

const { DisTube } = require('distube');
const { YouTubePlugin } = require('@distube/youtube');
const { SpotifyPlugin } = require('@distube/spotify');
const ffmpeg = require('ffmpeg-static');

// Inisialisasi DisTube dengan konfigurasi 24/7 dan FFmpeg
const distube = new DisTube(client, {
    ffmpeg: {
        path: ffmpeg // Memberi tahu bot lokasi ffmpeg
    },
    plugins: [
        new YouTubePlugin(),
        new SpotifyPlugin() // Mendukung link Spotify
    ]
});

// Event saat bot berhasil login dan online
client.once('ready', () => {
    console.log(`🤖 Bot telah online sebagai: ${client.user.tag}`);
    console.log(`✅ Siap membalas pesan untuk user dengan ID: ${MY_USER_ID}`);
});

// Event saat ada pesan masuk
client.on('messageCreate', async (message) => {
    // Abaikan jika pesan dari bot itu sendiri atau bot lain
    if (message.author.bot) return;

    // 1. Fitur Musik (Dahulukan pengecekan perintah)
    const args = message.content.split(' ');
    const command = args.shift().toLowerCase();

    if (command === '!play') {
        const voiceChannel = message.member?.voice?.channel;
        if (!voiceChannel) {
            return message.reply('Anda harus berada di Voice Channel untuk memutar musik!');
        }

        const music = args.join(' ');
        if (!music) return message.reply('Tuliskan judul lagu atau link musiknya!');

        console.log(`🎵 Memutar musik: ${music} di ${voiceChannel.name}`);
        distube.play(voiceChannel, music, {
            textChannel: message.channel,
            member: message.member,
            message
        });
        return; // Berhenti agar tidak memicu auto-responder
    }

    if (command === '!skip') {
        try {
            await distube.skip(message);
            message.reply('⏭️ Musik dilewati!');
        } catch (e) {
            message.reply('Tidak ada musik yang sedang diputar atau terjadi kesalahan.');
        }
        return;
    }

    if (command === '!stop') {
        try {
            distube.stop(message);
            message.reply('⏹️ Musik dihentikan!');
        } catch (e) {
            message.reply('Gagal menghentikan musik.');
        }
        return;
    }

    if (command === '!join') {
        const voiceChannel = message.member?.voice?.channel;
        if (!voiceChannel) return message.reply('Anda harus berada di Voice Channel!');
        
        try {
            await distube.voices.join(voiceChannel);
            message.reply(`✅ Berhasil masuk ke ${voiceChannel.name} (Stay 24/7 Mode)`);
        } catch (e) {
            message.reply('Gagal masuk ke channel.');
        }
        return;
    }

    // 2. Logika Auto-Responder (Hanya jika bukan perintah musik)
    const replyMessage = `Halo ${message.author}! Saat ini saya sedang offline atau sibuk. Saya akan membalas pesan Anda sesegera mungkin.`;

    // Cek apakah ini pesan DM (Direct Message)
    if (message.channel.isDMBased()) {
        console.log(`💬 DM masuk dari ${message.author.tag}`);
        try {
            await message.reply(replyMessage);
        } catch (error) {
            console.error('Gagal mengirim DM balasan:', error);
        }
        return;
    }

    // Cek apakah pesan ini me-mention (tag) user ID Anda di server
    if (message.mentions.has(MY_USER_ID)) {
        console.log(`🔔 Mention dari ${message.author.tag} di server ${message.guild.name}`);
        try {
            await message.reply(replyMessage);
        } catch (error) {
            console.error('Gagal membalas pesan di server:', error);
        }
    }
});

// Event DisTube untuk memberi info saat musik diputar
distube.on('playSong', (queue, song) => {
    queue.textChannel.send(`🎶 Sedang memutar: **${song.name}** - \`${song.formatDuration}\`\nDiminta oleh: ${song.user}`);
});

distube.on('addSong', (queue, song) => {
    queue.textChannel.send(`✅ Menambahkan ke antrean: **${song.name}**`);
});

distube.on('error', (channel, e) => {
    console.error('DisTube Error:', e);
    // Penanganan error agar tidak crash jika e.message undefined
    const errorMessage = e && e.message ? e.message : String(e);
    if (channel && typeof channel.send === 'function') {
        channel.send(`❌ Terjadi kesalahan: ${errorMessage.slice(0, 2000)}`);
    }
});

// Login ke Discord dengan token
client.login(TOKEN);
