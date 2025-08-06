/*CMD
  command: /broadcast
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *Give message*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/


var admin = 5723455420; // replace with your admin id
var botLink = "@" + bot.name;

// Define the broadcast function outside of the try block
function broadcast(type, method, cap, fileid, forward_chat_id, forward_message_id, entities) {
  var url = "https://api.teleservices.io/Broadcast/" + (type === "forward" ? "forward/index2.php" : "broadcast/");
  var botToken ="6992271087:AAG0cIk50wPykj2-_6qToaDATgzRf444lgM"
  var accessToken = "Teleservice_e8ddf45acfff48b963a455deda95da05396c9c873104256f5afb2a3350607b92"; // Generate it from @Tele_ServiceBot Must genarate for your bot for smooth broadcast 
Api.sendMessage({text: inspect(request)})
  HTTP.post({
    url: url,
    headers: { "content-type": "application/json" },
    body: {
      method: method,
      text: cap,
      access_token: accessToken,
      bot_token: botToken,
      admin: admin,
      type: type,
      file_id: fileid,
      caption: cap,
      parseMode: "Markdown", // you can change it to Markdown
      disableWebPreview: false, // boolean value [true/false]
      protectContent: false, // pass true if you don't allow to forward/save message
      ispin: false, // pass true if you want to pin broadcast messages
      forward_chat_id: forward_chat_id || null,
      forward_message_id: forward_message_id || null,
      forward: false
    }
  });
}

if (user.telegramid == admin) {
  try {
    var boarding = "";
    var caption = request.caption || request.test || null;

    // Handling forwarded media (photo, video, etc.)
    if (request.forward_from_chat) {
      // For forwarded messages from a chat
      broadcast("forward", "forwardMessage", null, null, request.forward_from_chat.id, request.forward_from_message_id);
      return;
    } else if (request.forward_from) {
      // For forwarded messages from a user
      broadcast("forward", "forwardMessage", null, null, request.chat.id, request.message_id);
      return;
    }

    // Handling regular messages and media
    if (request.photo && request.photo[0]) {
      broadcast("photo", "sendPhoto", caption, request.photo[0].file_id, null, null);
      return;
    }
    if (request.text) {
      broadcast("text", "sendMessage", request.text, null, null, null);
      return;
    }
    if (request.video) {
      broadcast("video", "sendVideo", caption, request.video.file_id, null, null);
      return;
    }
    if (request.audio) {
      broadcast("audio", "sendAudio", caption, request.audio.file_id, null, null);
      return;
    }
    if (request.document) {
      broadcast("document", "sendDocument", caption, request.document.file_id, null, null);
      return;
    }
    if (request.sticker) {
      broadcast("sticker", "sendSticker", null, request.sticker.file_id, null, null);
      return;
    }
    if (request.animation) {
      broadcast("animation", "sendAnimation", caption, request.animation.file_id, null, null);
      return;
    }
    if (request.voice) {
      broadcast("voice", "sendVoice", caption, request.voice.file_id, null, null);
      return;
    }
    if (request.video_note) {
      broadcast("video_note", "sendVideoNote", caption, request.video_note.file_id, null, null);
      return;
    }

  } catch (err) {
    Bot.sendMessage(err + " *Please Reach out @teleservices_support with Error Screenshot.*");
  }
} else {
  // Code by @Teleservice_Assistant_bot
Api.sendSticker({
    chat_id: user.telegramid, // User's Telegram ID
    sticker: "CAACAgUAAxkBAAIF_mcsifYPJhWsqYvdn88Oj0Sk5DrCAAIqAwACOFvAVQz9Zq7-dQNeNgQ" // Your sticker file ID
});

}
