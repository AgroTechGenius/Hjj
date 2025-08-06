/*CMD
  command: *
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

// Updated regex to match Spotify tracks, albums, and playlists
var regexTrack = /https?:\/\/(open|play)\.spotify\.com\/track\/[a-zA-Z0-9]{22}/;
var regexAlbum = /https?:\/\/(open|play)\.spotify\.com\/album\/[a-zA-Z0-9]{22}/;
var regexPlaylist = /https?:\/\/(open|play)\.spotify\.com\/playlist\/[a-zA-Z0-9]{22}/;
var regexSpotifyLink = /https?:\/\/(open|play)\.spotify\.com\/(track|album|playlist)\/[a-zA-Z0-9]{22}/;
if (chat.chat_type !== "private" &&regexSpotifyLink.test(message) ) {
  
Api.sendChatAction({
  chat_id: chat.chatid,
  action: "typing"
});
  var text1 = "*Downloading your track ⬇️*";

      Bot.sendMessage(text1, {
        on_result: "/succes",
        parse_mode: "Markdown",
        is_reply: true
      });
      
      var url = "https://song-teleservice.vercel.app/spotify/down?url=" + message;

      HTTP.get({
        url: url,
        success: "/tt "+message.split("/").pop()
      });
    return;
}
if (message.match(/https?:\/\//)) { 
  
Api.sendChatAction({
  chat_id: chat.chatid,
  action: "typing"
});
  if (regexSpotifyLink.test(message)) {
    if (regexTrack.test(message)) {
      var text1 = "*Downloading your track ⬇️*";

      Bot.sendMessage(text1, {
        on_result: "/succes",
        parse_mode: "Markdown",
        is_reply: true
      });
      
      var url = "https://song-teleservice.vercel.app/spotify/down?url=" + message;

      HTTP.get({
        url: url,
        success: "/tt "+message.split("/").pop()
      });

    } else if (regexAlbum.test(message)) {
      const trackId = message.split('/').pop();

      Bot.runCommand("/album " + trackId + "::" + 1);
      
    } else if (regexPlaylist.test(message)) {
   
      const trackId = message.split('/').pop();

      Bot.runCommand("/playlist " +trackId+ "::" +1);
      
    }
  } else {
    Bot.sendMessage("*Not a valid Spotify URL. Please provide a Spotify track, album, or playlist link.*", { parse_mode: "Markdown" });
  }
} else if (chat.chat_type == "private"){
Api.sendChatAction({
  chat_id: chat.chatid,
  action: "typing"
});
  var page = params ? parseInt(params) : 1;
  let query = message; 
  
  let text = query.replace(/\s/g, "+"); 
  
  Bot.runCommand("/search "+text+":"+1);  
}
