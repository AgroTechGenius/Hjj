/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Code by @Teleservice_Assistant_bot
if (chat.chat_type !== "private") {
    return;
}

if(params){
  var id = params
  Bot.runCommand("/down "+id)
  return
  }
var inline_keyboard = [
    [{ text: "Search Song 🔍", switch_inline_query_current_chat: "" }],
    [{ text: "Update Channel ✅", url: "https://t.me/Osunhive" }]
];
var photo = "https://ibb.co/tbpSRRH"
var text = `*Hey ${user.first_name}! 🎶*

_Welcome to the Spotify Downloader Bot!_

Here's how to use me:

🔹 *Search Songs:* Use the inline query or send the song's Spotify URL.
🔹 *Albums & Playlists:* Send the Spotify URL.

I'll fetch your music in no time. Enjoy! 🎧

*Happy Listening!* 🥳`;
var buttons = { inline_keyboard: inline_keyboard };
HTTP.post({
    url: "https://api.telegram.org/bot" + bot.token + "/sendPhoto",
    body: {
        chat_id: user.telegramid,
        photo: photo,
        caption: text,
        reply_markup: {
            inline_keyboard: inline_keyboard
        },
        parse_mode: "Markdown" // Use Markdown for formatting
    }
});
