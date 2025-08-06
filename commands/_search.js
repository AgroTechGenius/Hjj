/*CMD
  command: /search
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

let inputString = params;
let parts = inputString.split(":"); // Split the string by ":"

// Extract query and page
let page = parseInt(parts[1], 10); // Ensure page is an integer
let query = parts[0];

// Calculate offset based on page ranges
let offset = 0;  // Default offset for pages 1-5
if (page >= 6 && page <= 10) {
  offset = 1;
} else if (page >= 11 && page <= 15) {
  offset = 2;
} else if (page >= 16 && page <= 20) {
  offset = 3;
}

// Construct the API URL
let url = "https://song-teleservice.vercel.app/spotify/search?q=" + encodeURIComponent(query) + "&limit=50&offset=" + offset*50;

// Make the HTTP request
HTTP.get({
  url: url,
  success: "/search2 " + query + ":" + page // Callback to handle the next action
});
