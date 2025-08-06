/*CMD
  command: /playlist2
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

// Define your JSON response
var response = JSON.parse(content).data;
// Determine the page number based on params
let inputString = params ? params : "defaultQuery:1"; // Default if params not present
let parts = inputString.split("::"); // Split the string by ":"

// Extract query and page from params
let query = parts[0]; // Extract query
let page = parts[1] ? parseInt(parts[1]) : 1;  // Default to page 1 if not present
var botsPerPage = 10;  // Maximum number of bots per page
var offset = (page - 1) * botsPerPage;

// Function to create the inline keyboard with pagination
function createInlineKeyboard(data, page) {
    var inlineKeyboard = [];

    // Loop to create one button per row
    for (var i = offset; i < data.length && i < offset + botsPerPage; i++) {
        var track = data[i];
        const trackId = track.spotifyUrl.split('/').pop();
        inlineKeyboard.push([
            {
                text: `${track.trackName} - ${track.artist}`, // Use song name for the button
                callback_data: "/down " + trackId // Set callback for download link
            }
        ]);
    }

    // Add pagination buttons
    var navigationRow = [];

    // Add "Back" button if on page 2 or higher
    if (page > 1) {
        var prevPage = page - 1;
        navigationRow.push({
            text: "⬅️ Back",
            callback_data: "/playlist " + query + "::" + prevPage
        });
    }

    // Add "Next" button if there are more songs to show on the next page
    if (data.length > offset + botsPerPage) {
        var nextPage = page + 1;
        navigationRow.push({
            text: "Next ➡️",
            callback_data: "/playlist " + query + "::" + nextPage
        });
    }

    if (navigationRow.length > 0) {
        inlineKeyboard.push(navigationRow);
    }

    return inlineKeyboard;
}

// Check if the status is success and there are tracks available
if (response.tracks && response.tracks.length > 0) {
    var inlineKeyboard = createInlineKeyboard(response.tracks, page);

    // Check if handling a callback
    if (request.data) {
        var chat_id = request.message.chat.id;
        var message_id = request.message.message_id;

        // Determine the new page number
        var inlineKeyboard = createInlineKeyboard(response.tracks, page);

        // Edit the existing message with the new inline keyboard
        Api.editMessageText({
            chat_id: chat_id,
            message_id: message_id,
            text: "*Select The Song 🎵 You Want To Download*",
            parse_mode: "markdown",
            reply_markup: JSON.stringify({
                inline_keyboard: inlineKeyboard
            })
        });
    } else {
    

        // Send a message with the inline keyboard
        Api.sendMessage({
            chat_id: chat.chatid,
            text: "*Select The Song 🎵 You Want To Download*",
            parse_mode: "markdown",
            reply_markup: JSON.stringify({
                inline_keyboard: inlineKeyboard
            })
        });
            // Send developer credit message
    Api.sendMessage({
        chat_id: chat.chatid,
        text: "Developed by @Osunhive",
        
    });
    }

} else {
    // Handle the case where no tracks are available
    Api.sendMessage({
        parse_mode: "Markdown",
        text: "*No Tracks Found*",
    });
}
