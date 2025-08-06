/*CMD
  command: /lyrics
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

if (!content) {
  if(!params){
    Bot.runCommand("/start")
    return;
  }
  var id = params;
  var url = "https://song-teleservice.vercel.app/spotify/lyrics?id="+id;
 HTTP.get({
    url: url,
    success: "/lyrics"
  });
} else {
  // Code by @Teleservice_Assistant_bot
  var jsonData = JSON.parse(content); // Parse the JSON data

  if (jsonData.detail){
    if (request.data) {
      Api.answerCallbackQuery({
        callback_query_id: request.id,
        text: `❌ Lyrics not found `,
        parse_mode: "html",
        show_alert: true
      });
      return;
    }
    Api.sendMessage({ text: "🚫 Lyrics not available.", parse_mode: "markdown" });
  } else {
    var lines = jsonData.lines; // Extract lines from parsed data
  var title = jsonData.details.title || "Unknown "
  var artist = jsonData.details.artists || "Unknown "
  var lyrics = `<b>🎶 ${title} - ${artist} 🎶</b>\n\n`;
  var image_url = jsonData.details.cover;
  var surl = "https://open.spotify.com/track/"+jsonData.details.id;
  // Check if lyrics are available
    // Collect all words into a formatted message
      lyrics += jsonData.lyrics+"\n  <a href='" +
      image_url +
      "'>ㅤ</a>"; 

    // Function to split and send lyrics in chunks based on new lines
    function splitAndSendLyrics(lyrics) {
      var maxLength = 4096; // Maximum message length
      var chunks = lyrics.split("\n"); // Split by new line
      var currentChunk = ""; // Initialize current chunk

      // Loop through each line to form chunks
      for (var i = 0; i < chunks.length; i++) {
        if ((currentChunk + chunks[i] + "\n").length > maxLength) {
          // Send current chunk if adding the next line exceeds max length
          Api.sendMessage({ text: currentChunk.trim(), parse_mode: "markdown" });
          currentChunk = ""; // Reset current chunk
        }
        currentChunk += chunks[i] + "\n"; // Append line to current chunk
      }

      // Send any remaining lines as the last chunk
      if (currentChunk) {
        Api.sendMessage({ text: currentChunk.trim(), parse_mode: "html" });
      }
    }

    // Send the formatted lyrics message in chunks
    splitAndSendLyrics(lyrics);
  }
}
