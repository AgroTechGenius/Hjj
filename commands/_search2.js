/*CMD
  command: /search2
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
var response = JSON.parse(content);
// Determine the page number based on params
let inputString = params ? params : "defaultQuery:1"; // Default if params not present
let parts = inputString.split(":"); // Split the string by ":"

// Extract query and page from params
let query = parts[0]; // Extract query
let page = parts[1] ? parseInt(parts[1]) : 1;  // Default to page 1 if not present
var botsPerPage = 10;  // Maximum number of bots per page

// Ensure the page is within 1 to 20
if (page < 1) {
    page = 1;
} else if (page > 20) {
    page = 20;
}

// Calculate offset differently for pages based on page number
var offset;
if (page <= 5) {
    // Normal offset calculation for the first 5 pages
    offset = (page - 1) * botsPerPage;
} else if (page <= 10) {
    // Pages 6-10 behave as pages 1-5
    offset = (page - 6) * botsPerPage;
} else if (page <= 15) {
    // Pages 11-15 behave as pages 1-5 again
    offset = (page - 11) * botsPerPage;
} else if (page <= 20) {
    // Pages 16-20 behave as pages 1-5 again
    offset = (page - 16) * botsPerPage;
}

// Function to create the inline keyboard with pagination
function createInlineKeyboard(data, page) {
    var inlineKeyboard = [];
    
    // Get the subset of tracks for the current page
    var tracksForPage = data.slice(offset, offset + botsPerPage);

    // Loop to create one button per row for the tracks
tracksForPage.forEach(function(track) {
    const trackId = track.spotifyUrl.split('/').pop();
    const artists = track.artists.map(artist => artist.name).join(' & '); // Join artist names with "&"
    inlineKeyboard.push([
        {
            text: `🔎 ${track.trackName} - ${artists} 🔎`, // Use song name and artists for the button
            callback_data: "/down " + trackId // Set callback for download link
        }
    ]);
});
    // Add pagination buttons
    var navigationRow = [];

    // Add "⬅️ Back" button if on page 2 or higher
    if (page > 1) {
        var prevPage = page - 1;
        navigationRow.push({
            text: "⬅️ Back",
            callback_data: "/search " + query + ":" + prevPage
        });
    }

    // Add "Next ➡️" button if there are still more pages and current page is less than 20
    if (page < 20 && tracksForPage.length === botsPerPage) {
        var nextPage = page + 1;
        navigationRow.push({
            text: "Next ➡️",
            callback_data: "/search " + query + ":" + nextPage
        });
    }

    // Add a row with "First" and "Last" page buttons
    var startEndRow = [];
    if (page !== 1) {
        startEndRow.push({
            text: "⏪ First",
            callback_data: "/search " + query + ":1"
        });
    }
    if (page !== 20 && tracksForPage.length === botsPerPage) {
        startEndRow.push({
            text: "Last ⏩",
            callback_data: "/search " + query + ":20"
        });
    }

    if (startEndRow.length > 0) {
        inlineKeyboard.push(startEndRow);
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
            text: "Developed by @Osunhive"
        });
    }

} else {
    // Handle the case where no tracks are available
    Api.sendMessage({
        parse_mode: "Markdown",
        text: "*No Tracks Found*",
    });
}
