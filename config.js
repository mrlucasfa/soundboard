/* ==========================================================
   SOUND BOARD 2000 — config

   ADD A SOUND  : drop the file in  sounds/  then add one line to `sounds`.
   ADD A SONG   : drop the file in  pages/songs/  then add one line to `songs`.

   Each entry can be just a file name:   "airhorn.mp3"
   or an object with any of these (all optional except `file`):

   sounds:  { file, label, emoji, key, volume }
   songs :  { file, title, artist, emoji, start, length }

     label / title : text shown on the button (default: made from the file name)
     emoji         : icon (default: 🔊 for sounds, 🎵 for songs)
     key           : keyboard shortcut (default: 1-9, 0, then q w e r ...)
     volume        : 0 to 1 (default 1)
     start         : where the song peek begins, in seconds,
                     or "mid" to start around 40% of the song (default 0)
     length        : seconds of the peek (default: previewSeconds below)

   Tip: a song named  "Artist - Title.mp3"  fills in artist and title for you.
   ========================================================== */
window.SOUNDBOARD = {

  folders: {
    sounds: "sounds/",
    songs:  "pages/songs/"
  },

  previewSeconds: 30,   // default length of a song peek

  // When the site is opened through a web server that lists folders
  // (VS Code Live Server, `python -m http.server`, `npx serve`...),
  // any audio file found in the folders is added automatically,
  // even if it is not listed below. Opening index.html by double-click
  // (file://) can't read folders, so list new files here instead.
  autoDiscover: true,

  sounds: [
    { file: "aah.mp3", label: "Aah", emoji: "😫" },
    { file: "among-us-reveal.mp3", label: "Reveal", emoji: "🧐" },
    { file: "anime-wow.mp3", label: "Anime Wow", emoji: "✨" },
    { file: "bing.mp3", label: "Bing", emoji: "🔔" },
    { file: "boom.mp3", label: "Boom", emoji: "💥" },
    { file: "bruh.mp3", label: "Bruh", emoji: "🤦" },
    { file: "click.mp3", label: "Click", emoji: "🖱️" },
    { file: "eh.mp3", label: "Eh", emoji: "😐" },
    { file: "fah.mp3", label: "Fah", emoji: "🎺" },
    { file: "fail.mp3", label: "Fail", emoji: "❌" },
    { file: "letsgo.mp3", label: "Let's Go", emoji: "🔥" },
    { file: "magic.mp3", label: "Magic", emoji: "🪄" },
    { file: "minecraft-oof.mp3", label: "Minecraft Oof", emoji: "⛏️" },
    { file: "mystery.mp3", label: "Mystery", emoji: "🕵️" },
    { file: "nope.mp3", label: "Nope", emoji: "☝️" },
    { file: "notification.mp3", label: "Notification", emoji: "📱" },
    { file: "oh-my-god.mp3", label: "Oh My God", emoji: "😱" },
    { file: "ohno.mp3", label: "Oh No", emoji: "😰" },
    { file: "omg.mp3", label: "OMG", emoji: "😲" },
    { file: "oof.mp3", label: "Oof", emoji: "😖" },
    { file: "sad-violin.mp3", label: "Sad Violin", emoji: "🎻" },
    { file: "saywhat.mp3", label: "Say What", emoji: "🗣️" },
    { file: "typing.mp3", label: "Typing", emoji: "⌨️" },
    { file: "vine-boom.mp3", label: "Vine Boom", emoji: "🔊" },
    { file: "wow.mp3", label: "Wow", emoji: "😮" },
    { file: "yessir.mp3", label: "Yessir", emoji: "😎" },

    // , { file: "airhorn.mp3", label: "Airhorn", emoji: "📣", volume: 0.6 }
  ],

  songs: [
    { file: "Bossa.mp3", title: "Bossa", emoji: "🎷", start: 0, length: 30 },
    { file: "Breathe.mp3", title: "Breathe", emoji: "🌬️", start: 0, length: 30 },
    { file: "Breeze.mp3", title: "Breeze", emoji: "🍃", start: 0, length: 30 },
    { file: "Dreamy.mp3", title: "Dreamy", emoji: "💭", start: 0, length: 30 },
    { file: "Emotional.mp3", title: "Emotional", emoji: "🥹", start: 0, length: 30 },
    { file: "Farming.mp3", title: "Farming", emoji: "🌾", start: 0, length: 30 },
    { file: "Frost.mp3", title: "Frost", emoji: "❄️", start: 0, length: 30 },
    { file: "Futuristic.mp3", title: "Futuristic", emoji: "🚀", start: 0, length: 30 },
    { file: "Gentle.mp3", title: "Gentle", emoji: "🕊️", start: 0, length: 30 },
    { file: "Global.mp3", title: "Global", emoji: "🌍", start: 0, length: 30 },
    { file: "Huge.mp3", title: "Huge", emoji: "🏔️", start: 0, length: 30 },
    { file: "Lobby.mp3", title: "Lobby", emoji: "🛎️", start: 0, length: 30 },
    { file: "Muddy.mp3", title: "Muddy", emoji: "🤠", start: 0, length: 30 },
    { file: "Nightlife.mp3", title: "Nightlife", emoji: "🌃", start: 0, length: 30 },
    { file: "Oceanic.mp3", title: "Oceanic", emoji: "🌊", start: 0, length: 30 },
    { file: "Optimistic.mp3", title: "Optimistic", emoji: "🌈", start: 0, length: 30 },
    { file: "Positive.mp3", title: "Positive", emoji: "😄", start: 0, length: 30 },
    { file: "Relaxed.mp3", title: "Relaxed", emoji: "😌", start: 0, length: 30 },
    { file: "Retro.mp3", title: "Retro", emoji: "📼", start: 0, length: 30 },
    { file: "Runner.mp3", title: "Runner", emoji: "🏃", start: 0, length: 30 },
    { file: "Sailing.mp3", title: "Sailing", emoji: "⛵", start: 0, length: 30 },
    { file: "Snorkeling.mp3", title: "Snorkeling", emoji: "🤿", start: 0, length: 30 },
    { file: "Stylish.mp3", title: "Stylish", emoji: "😎", start: 0, length: 30 },
    { file: "Sunny.mp3", title: "Sunny", emoji: "☀️", start: 0, length: 30 },
    { file: "Television.mp3", title: "Television", emoji: "📺", start: 0, length: 30 },
    { file: "Tense.mp3", title: "Tense", emoji: "😬", start: 0, length: 30 },
    { file: "Woods.mp3", title: "Woods", emoji: "🌲", start: 1, length: 30 },

    // { file: "another.mp3", title: "Another", artist: "Me", start: 45, length: 20 }
  ]
};
