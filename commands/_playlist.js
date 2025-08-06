/*CMD
  command: /playlist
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

let inputString = params
let parts = inputString.split("::"); // Split the string by ":"

let page = parts[1];
let query = parts[0]; 
var url = "https://song-teleservice.vercel.app/spotify/search?url=https://open.spotify.com/playlist/"+query+"&playlist=true"

HTTP.get({
  url: url,
  success: "/playlist2 "+query+"::"+page
  })
