/*CMD
  command: /tt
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

var res = JSON.parse(content);
var url = res.download_link || null;
var title = res.title
var image = res.image
var duration = res.duration
var artist = res.artist
var releaseDate = res.releaseDate
let msg_id = options.result.message_id;



if (url) {
  Bot.editMessage("*🎵 Uploading Your Song... ⬆️*", msg_id);

  Api.sendChatAction({
    chat_id: chat.chatid,
    action: "upload_audio"
  });

  Api.deleteMessage({ message_id: msg_id });

  var cap = `*🎶 Music Downloaded by @${bot.name} 🎧*
  
*Title :* _${title} - ${artist}_
*Duration : ${duration}*
*ReleaseDate : ${releaseDate}*

🎉 Enjoy the beats and have a great time! 🎉`;

  var channel = "Osunhive";
  var button = [
    [
          {
        text: "🎤 Get Lyrics",
        callback_data: "/lyrics " + params
      }
    ],
    [
      {
        text: "🔍 Search Inline",
        switch_inline_query_current_chat: ""
      },
         {
        text: "Share 🖇️",
        url: "https://t.me/Osunhivehostbot?start=" +params
          }
      ],
      [
      {
        text: "✅ Join for Updates",
        url: "https://t.me/" + channel
      }
    ]
  ];

  Api.sendDocument({
    document: url,
    caption: cap,
    parse_mode: "markdown",
    reply_markup: {
      inline_keyboard: button
    }
  });
} else {
  Bot.editMessage("*❌ Failed to Send Song. Please try again later.*", msg_id);
}
