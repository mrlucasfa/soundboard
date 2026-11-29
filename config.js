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
    { file: "among-us-reveal.mp3", label: "Reveal", emoji: "🧐" },
    { file: "oh-my-god.mp3",       label: "Oh My God",       emoji: "😱" },
    { file: "vine-boom.mp3",       label: "Boom",       emoji: "🧐" },
    { file: "minecraft-oof.mp3",   label: "Oof",   emoji: "😖" },
    { file: "fail.mp3",            label: "Fail",            emoji: "❌" },
    { file: "anime-wow.mp3",       label: "Wow",       emoji: "✨" },
    { file: "nope.mp3",            label: "Nope",            emoji: "☝️" },
    { file: "sad-violin.mp3",      label: "Sad Violin",      emoji: "🎻" },
    { file: "bruh.mp3",            label: "Bruh",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
    { file: "-",            label: "-",            emoji: "🤦" },
     
    // , "another-sound.mp3"
    // , { file: "airhorn.mp3", label: "Airhorn", emoji: "📣", volume: 0.6 }
  ],

  songs: [
   { file: "pages/songs/Bossa.mp3", title: "Bossa", artist: "Bossa", start: 45 },
   { file: "my-song.mp3", title: "My Song", artist: "Me", start: 45 },
   { file: "my-song.mp3", title: "My Song", artist: "Me", start: 45 },
   { file: "my-song.mp3", title: "My Song", artist: "Me", start: 45 },
    // "Daft Punk - One More Time.mp3",
    // { file: "my-song.mp3", title: "My Song", artist: "Me", start: 45 },
    // { file: "another.mp3", start: "mid", length: 20 }
  ]
};
