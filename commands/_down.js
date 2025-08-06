/*CMD
  command: /down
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

Api.sendChatAction({
  chat_id: chat.chatid,
  action: "typing"
});
var track = "https://open.spotify.com/track/"+params

var regex = /https?:\/\/(open|play)\.spotify\.com\/track\/[a-zA-Z0-9]{22}/;

if (regex.test(track)) {
  var text1 = "*Downloading Your song ⬇️*";

  Bot.sendMessage(text1, {
    on_result: "/succes",
    parse_mode: "Markdown",
  });
  var url = "https://song-teleservice.vercel.app/spotify/search?url=" + track;

  HTTP.get({
    url: url,
    success: "/tt "+params
  });

} else {
  Bot.sendMessage("* Not a valid Spotify track URL.*");
}
