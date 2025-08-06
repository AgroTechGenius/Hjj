/*CMD
  command: /onLoading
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

var hits = JSON.parse(content).tracks;
var results = [];

hits.forEach(track => {
    const artists = track.artists.map(artist => artist.name).join(' & '); // Join multiple artist names with "&"
    
    results.push({
        type: "article",
        id: track.id, // Unique ID for each track
        title: track.trackName,
        description: `${artists} - ${track.album}`, // Multiple artists joined with "&"
        thumb_url: track.image, // Cover image
        thumb_width: 320, // Optional: width of the cover image
        thumb_height: 320, // Optional: height of the cover image
        input_message_content: {
            message_text: track.spotifyUrl,
            parse_mode: "Markdown" // Use Markdown to format the message
        },
        reply_markup: {
            inline_keyboard: [
                [
                    {
                        text: "🔍 Search Another",
                        switch_inline_query_current_chat: ""
                    }
                ]
            ]
        }
    });
});

Api.answerInlineQuery({
    inline_query_id: params,
    results: results,
    cache_time: 0 
});
