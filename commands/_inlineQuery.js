/*CMD
  command: /inlineQuery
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

if (!request.query) {
      return
    }
    let query=request.query
    let text=query.replace(/\s/g, "+");
    HTTP.post({ 
      url: "https://song-teleservice.vercel.app/spotify/search?limit=50&q="+text, 
      success: "/onLoading "+request.id 
      })
    
