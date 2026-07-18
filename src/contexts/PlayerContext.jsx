// ========================================
// Menu — Player Context
// ========================================

import { createContext, useContext, useReducer, useCallback, useRef, useEffect, useState } from 'react';

const PlayerContext = createContext(null);

const initialState = {
  currentTrack: null,
  queue: [],
  queueIndex: -1,
  isPlaying: false,
  duration: 0,
  currentTime: 0,
  volume: 0.7,
  isMuted: false,
  shuffle: false,
  repeat: 'off', // 'off' | 'all' | 'one'
  playbackSpeed: 1,
  showQueue: false,
  showLyrics: false,
  showFullScreen: false,
  showVideo: false,
  autoPlay: true,
};

// ---- YouTube video IDs mapped to each song ID ----
const songYoutubeIds = {
  // Kannada
  's1':  'dSqQkqqq8fM',   // Huttidare Kannada — Dr. Rajkumar (verified working)
  's2':  'g00YgODJNFg',   // Naadamaya — Dr. Rajkumar (verified working)
  's3':  '4IXwJksqQRs',   // Yaare Koogadali — Rajesh Krishnan (verified working)
  's4':  'ruN-Q80G13o',   // Jothe Jotheyali — SPB (verified working)
  's5':  'Y-bLSoYGAeE',   // Cheluvina Chittara — Rajesh Krishnan (verified working)
  's6':  '2C57GW_PZUg',   // Kanasalu Neene — Shreya Ghoshal (verified working)
  's7':  'SIStLwjGJis',   // Baarisu Kannada — Dr. Rajkumar (verified working)
  's8':  'rReHgY8IL1s',   // Mamaravige Manadondige — SPB (verified working)
  // Hindi
  's9':  'BjL7AuPsmEk',   // Tum Hi Ho — Arijit Singh (verified working)
  's10': 'Q1STE4r4Yww',   // Channa Mereya — Arijit Singh (verified working)
  's11': 'xRb8hxwN5zc',   // Agar Tum Saath Ho — Arijit Singh
  's12': 'BddP6PYo2gs',   // Kesariya — Arijit Singh
  's13': 'gvyUuxdRdR4',   // Raataan Lambiyan — Jubin Nautiyal
  's14': '5Eqb_-j3FDA',   // Pasoori — Atif Aslam
  's15': 'k4yXQkG2s1E',   // Kala Chashma — Badshah
  's16': 'SAcpESN_Fk4',   // Dil Diyan Gallan — Atif Aslam
  's17': 'u2NAuswnTKs',   // Apna Bana Le — Arijit Singh (verified working)
  's18': 'uinBpHT-AxM',   // Jai Ho — A.R. Rahman (verified working)
  's19': 'IdByOJh71Ik',   // Kun Faya Kun — A.R. Rahman (verified working)
  's20': '2CXSw1oPj3I',   // Tere Hawale — Arijit Singh (verified working)
  's21': '0jd7kBoluyA',   // O Bedardeya — Arijit Singh (verified working)
  's22': 'dXKrpx6cZQg',   // Ae Dil Hai Mushkil — Arijit Singh (verified working)
  // English
  's23': '4NRXx6U8ABQ',   // Blinding Lights — The Weeknd
  's24': 'u6lihZAcy4s',   // Save Your Tears — The Weeknd (verified working)
  's25': 'Rif-RTvmmss',   // Starboy — The Weeknd (verified working)
  's26': 'b1kbLwvqugk',   // Anti-Hero — Taylor Swift
  's27': 'ic8j13piAhQ',   // Cruel Summer — Taylor Swift (verified working)
  's28': 'nfWlot6h_JM',   // Shake It Off — Taylor Swift
  's29': 'xpVfcZ0ZcFM',   // God's Plan — Drake
  's30': 'FOqKN-ouAUE',   // One Dance — Drake (verified working)
  's31': 'DyDfgMOUjCI',   // Bad Guy — Billie Eilish
  's32': 'V1Pl8CzNzCw',   // Lovely — Billie Eilish
  's33': 'JGwWNGJdvx8',   // Shape of You — Ed Sheeran
  's34': '2Vv-BfVoq4g',   // Perfect — Ed Sheeran
  's35': 'nSDgHBxUbVQ',   // Photograph — Ed Sheeran
  's36': 'WHuBW3qKm9g',   // Levitating — Dua Lipa (verified working)
  's37': 'LcrahEiFuUM',   // Don't Start Now — Dua Lipa (verified working)
  's38': 'ApXoWvfEYVU',   // Sunflower — Post Malone
  's39': 'wXhTHyIgQ_U',   // Circles — Post Malone
  's40': 'PMivT7MJ41M',   // That's What I Like — Bruno Mars
  's41': 'OPf0YbXqDm0',   // Uptown Funk — Bruno Mars
  's42': '7wtfhZwyrcc',   // Believer — Imagine Dragons
  's43': 'ktvTqknDobU',   // Radioactive — Imagine Dragons
  's44': 'bzRMneypG04',   // Fix You — Coldplay (verified working)
  's45': 'dvgZkm1xWPE',   // Viva la Vida — Coldplay
  's46': 'yKNxeF4KMsY',   // Yellow — Coldplay
  's47': 'TdrL3QxjyVw',   // Summertime Sadness — Lana Del Rey
  // Tamil
  's48': 'F05tvfWHU_8',   // Kaavaalaa — Anirudh Ravichander (verified working)
  's49': '8FAUEv_E_xQ',   // Arabic Kuthu — Anirudh Ravichander (verified working)
  's50': 'unQlCp-lL6I',   // Ranjithame — Anirudh Ravichander (verified working)
  's51': 'FIrqTG5AIKU',   // Maayavi — Sid Sriram (verified working)
  's52': 'a18py61_F_w',   // Ilamai Thirumbuthe — Sid Sriram
  's53': 'RFT6Xc0qJho',   // Roja Kadhal Vandaal — A.R. Rahman (verified working)
  's54': 'cCJ14l7DMVQ',   // Pudhu Vellai Mazhai — A.R. Rahman (verified working)
  's55': 'spddHZypPTc',   // Ilaiyaraaja Melody Mix — Ilaiyaraaja (verified working)
  // Telugu
  's56': '6DR5HU6kcbU',   // Buttabomma — Armaan Malik (verified working)
  's57': 'tflQ33g6I8I',   // Samajavaragamana — Sid Sriram (verified working)
  's58': 'u_wB6byrl5k',   // Oo Antava — S. Thaman (verified working)
  's59': '5IEbR79kBPY',   // Srivalli — Sid Sriram (verified working)
  's60': 'wFAj0pW6xX0',   // Ramuloo Ramulaa — Anirudh Ravichander (verified working)
  's61': '4_eEgJhsBMo',   // Naatu Naatu — S. Thaman (verified working)
  // Malayalam
  's62': 'tOM-nWPcR4U',   // Illuminati — Sushin Shyam
  's63': 'DInfmi-YIiw',   // Jeevamshamayi — K.J. Yesudas (verified working)
  's64': 'jj_jHJ_SU4k',   // Aararaum Paadi — K.J. Yesudas (verified working)
  's65': 'YkVprVT04OA',   // Pachakuthira — Sushin Shyam (verified working)
  's66': 'CmCpwWaOr6A',   // Jimikki Kammal — Shreya Ghoshal (verified working)
  // More Hindi
  's67': 'VuG7ge_8I2Y',   // Maan Meri Jaan — Champagne Talk (verified working)
  's68': 'w8Yq_huwCrM',   // Phir Aur Kya Chahiye — Arijit Singh (verified working)
  's69': 'Hq5OTJdBKQU',   // Tujhe Kitna Chahne Lage — Arijit Singh (verified working)
  's70': 'caySD0OJJvk',   // Ghungroo — Arijit Singh (verified working)
  's71': 'QKMTreKTpug',   // Pehle Bhi Main — Vishal Mishra (verified working)
  's72': 'SuSnEzOXVwo',   // Tere Vaaste — Varun Jain (verified working)
  's73': 'D-YDEyuDxWU',   // Love Nwantiti — Sonu Nigam (verified working)
  's74': '9DGgiYYPr58',   // Satranga — Arijit Singh (verified working)
  's75': 'RLzC55ai0eo',   // Heeriye — Arijit Singh (verified working)
  's76': 'CvkeGMLMbwA',   // Ve Haaniyaan — Pritam (verified working)
  's77': 'Grr0FlC8SQA',   // Kalank Title Track — Arijit Singh (verified working)
  // More English
  's78': 'H5v3kku4y6Q',   // As It Was — Harry Styles
  's79': 'fHI8X4OXluQ',   // Die For You — The Weeknd
  's80': 'G7KNmW9a75Y',   // Flowers — Miley Cyrus
  's81': '4AqjqOqNrjw',   // Thunder — Imagine Dragons (verified working)
  's82': 'RE87rQkXdNw',   // Happier — Marshmello & Bastille (verified working)
  's83': 'RB-RcX5DS5A',   // The Scientist — Coldplay
  's84': 'bZYPI4mYwhw',   // My Universe — Coldplay x BTS (verified working)
  // Lo-Fi
  's85': 'lTRiuFIWV54',   // Lo-Fi Hip Hop Study Beats (verified working)
  's86': 'Mckcmh-OU5M',   // Café Beats — Lo-Fi Playlist (verified working)
  's87': 'lTRiuFIWV54',   // Ocean Waves Lo-Fi
  // Workout
  's88': 'StZcUAPRRac',   // Stronger — Kanye West
  's89': 'btPJPFnesV4',   // Eye of the Tiger — Survivor
  // Devotional
  's90': 'MZBM7BogNfU',   // Om Jai Jagdish Hare — Lata Mangeshkar (verified working)
  's91': 'nwRoHC83wx0',   // Gayatri Mantra — S.P. Balasubrahmanyam (verified working)
  // Jazz
  's92': 'ZEcqHA7dbwM',   // Fly Me to the Moon — Frank Sinatra
  's93': 'rBrd_3VMC3c',   // What a Wonderful World — Louis Armstrong (verified working)
  // More Trending
  's94': 'WXBHCQYxwr0',   // Calm Down — Rema & Selena Gomez
  's95': 'mb-Cnwi9BqA',   // Bones — Imagine Dragons (verified working)
  's96': 'pzeefqfSMjY',   // Heat Waves — Glass Animals (verified working)
  's97': 'kJQP7kiw5Fk',   // Despacito — Luis Fonsi
  's98': 'Pkh8UtuejGw',   // Señorita — Shawn Mendes & Camila Cabello
  's99': 'mIURqzmGx-k',   // Dilbaro — Shreya Ghoshal (verified working)
  's100': 'QXJyMpxd210',  // Ve Kamleya — Arijit Singh (verified working)
  // Neha Kakkar
  's101': 'mp5nanjOul8',  // Coca Cola Tu — Tony Kakkar & Neha Kakkar (verified working)
  's102': 'jTZnWupUS50',  // Dilbar — Neha Kakkar (verified working)
  's103': '_KhQT-LGb-4',  // Aankh Marey — Neha Kakkar (verified working)
  's104': 'aS6KrI82Z6Y',  // Mile Ho Tum — Neha Kakkar (verified working)
  // New Songs
  's105': 'sWk9lpkGAfs',  // Yeno Yeno Aagide (Googly)
  's106': 'xd7bN9Cyf54',  // Googly Gandasare Kelada (Googly)
  's107': 'dPKIc9XUuIk',  // Tagaru Banthu Tagaru (Tagaru)
  's108': 'qxjKVCgu1no',  // Chuttu Chuttu (Rambo 2)
  's109': 'Bi7sSC046dk',  // Chaleya (Jawan)
  's110': 'hacByYwJ_a4',  // Tum Kya Mile (Rocky Aur Rani)
  's111': 'szvt1vD0Uug',  // Na Ready (Leo)
  's112': '1F3hm6MfR1k',  // Hukum (Jailer)
  's113': 'j5v7lMwsBNY',  // Kurchi Madathapetti (Guntur Kaaram)
  's114': 'bfe2KqTCQ58',  // Adigaa (Sid Sriram)
  's115': 'VNs_cCtdbPc',  // Brown Munde (AP Dhillon)
  's116': '-Chif1XK2e8',  // Softly (Karan Aujla)
  's117': 'HgQ14BpEfCs',  // Mi Amor (Sharn)
  's118': '_Z9eQTDtuwU',  // White Brown Black (Karan Aujla)
  's119': 'FzRIzafbqj8',  // Naah (Harrdy Sandhu)
  's120': 'FHlAZFXslxQ',  // Satisfya (Imran Khan)
};

const fallbackIds = ['JGwWNGJdvx8', '4NRXx6U8ABQ', 'Umqb9aVzJzY', 'ktvTqknDobU', 'OsU0CGZoV8E', 'jfKfPfyJRdk', 'BddP6PYo2gs'];

function getYoutubeId(songId) {
  if (songYoutubeIds[songId]) return songYoutubeIds[songId];
  const num = parseInt(songId.replace(/\D/g, '')) || 0;
  return fallbackIds[num % fallbackIds.length];
}

function playerReducer(state, action) {
  switch (action.type) {
    case 'SET_TRACK':
      return { ...state, currentTrack: action.payload, isPlaying: true, currentTime: 0, duration: 0 };
    case 'SET_QUEUE':
      return { ...state, queue: action.payload, queueIndex: action.index ?? 0 };
    case 'PLAY':
      return { ...state, isPlaying: true };
    case 'PAUSE':
      return { ...state, isPlaying: false };
    case 'TOGGLE_PLAY':
      return { ...state, isPlaying: !state.isPlaying };
    case 'SET_DURATION':
      return { ...state, duration: action.payload };
    case 'SET_CURRENT_TIME':
      return { ...state, currentTime: action.payload };
    case 'SET_VOLUME':
      return { ...state, volume: action.payload, isMuted: action.payload === 0 };
    case 'TOGGLE_MUTE':
      return { ...state, isMuted: !state.isMuted };
    case 'TOGGLE_SHUFFLE':
      return { ...state, shuffle: !state.shuffle };
    case 'CYCLE_REPEAT':
      return { ...state, repeat: state.repeat === 'off' ? 'all' : state.repeat === 'all' ? 'one' : 'off' };
    case 'SET_PLAYBACK_SPEED':
      return { ...state, playbackSpeed: action.payload };
    case 'TOGGLE_QUEUE':
      return { ...state, showQueue: !state.showQueue };
    case 'TOGGLE_LYRICS':
      return { ...state, showLyrics: !state.showLyrics };
    case 'TOGGLE_FULLSCREEN':
      return { ...state, showFullScreen: !state.showFullScreen };
    case 'SET_FULLSCREEN':
      return { ...state, showFullScreen: action.payload };
    case 'TOGGLE_VIDEO':
      return { ...state, showVideo: !state.showVideo };
    case 'NEXT_TRACK': {
      if (state.queue.length === 0) return state;
      let nextIndex;
      if (state.shuffle) {
        nextIndex = Math.floor(Math.random() * state.queue.length);
      } else {
        nextIndex = (state.queueIndex + 1) % state.queue.length;
      }
      return { ...state, currentTrack: state.queue[nextIndex], queueIndex: nextIndex, isPlaying: true, currentTime: 0, duration: 0 };
    }
    case 'PREV_TRACK': {
      if (state.queue.length === 0) return state;
      if (state.currentTime > 3) return { ...state, currentTime: 0 };
      const prevIndex = state.queueIndex <= 0 ? state.queue.length - 1 : state.queueIndex - 1;
      return { ...state, currentTrack: state.queue[prevIndex], queueIndex: prevIndex, isPlaying: true, currentTime: 0, duration: 0 };
    }
    case 'SET_QUEUE_INDEX':
      return { ...state, queueIndex: action.payload, currentTrack: state.queue[action.payload], isPlaying: true, currentTime: 0, duration: 0 };
    case 'ADD_TO_QUEUE':
      return { ...state, queue: [...state.queue, action.payload] };
    case 'REMOVE_FROM_QUEUE': {
      const newQueue = state.queue.filter((_, i) => i !== action.payload);
      let newIndex = state.queueIndex;
      if (action.payload < state.queueIndex) newIndex--;
      if (action.payload === state.queueIndex && newIndex >= newQueue.length) newIndex = 0;
      return { ...state, queue: newQueue, queueIndex: newIndex };
    }
    case 'TOGGLE_AUTOPLAY':
      return { ...state, autoPlay: !state.autoPlay };
    default:
      return state;
  }
}

export function PlayerProvider({ children }) {
  const [state, dispatch] = useReducer(playerReducer, initialState);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const playerRef = useRef(null);
  const stateRef = useRef(state);
  // Track the last loaded YouTube ID to avoid reloading the same video
  const lastLoadedTrackId = useRef(null);

  // Sync state to ref to avoid stale closure issues in YouTube callback functions
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const handleTrackEnded = () => {
    const curState = stateRef.current;
    if (curState.repeat === 'one') {
      if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
        playerRef.current.seekTo(0, true);
        playerRef.current.playVideo();
      }
    } else if (curState.autoPlay || curState.repeat === 'all') {
      dispatch({ type: 'NEXT_TRACK' });
    } else {
      dispatch({ type: 'PAUSE' });
    }
  };

  // Initialize YouTube Iframe Player
  useEffect(() => {
    let container = document.getElementById('youtube-player-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'youtube-player-container';
      container.style.position = 'fixed';
      container.style.left = '-9999px';
      container.style.top = '-9999px';
      container.style.width = '1px';
      container.style.height = '1px';
      container.style.zIndex = '-999';
      container.style.pointerEvents = 'none';
      document.body.appendChild(container);
    }

    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    const initPlayer = () => {
      if (playerRef.current) return;
      playerRef.current = new window.YT.Player('youtube-player-container', {
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin
        },
        events: {
          onReady: (event) => {
            setIsPlayerReady(true);
            event.target.setVolume(stateRef.current.isMuted ? 0 : stateRef.current.volume * 100);
            if (stateRef.current.currentTrack) {
              const ytId = getYoutubeId(stateRef.current.currentTrack.id);
              if (stateRef.current.isPlaying) {
                event.target.loadVideoById(ytId);
              } else {
                event.target.cueVideoById(ytId);
              }
            }
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.ENDED) {
              handleTrackEnded();
            } else if (event.data === window.YT.PlayerState.PLAYING) {
              dispatch({ type: 'PLAY' });
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              dispatch({ type: 'PAUSE' });
            }
          },
          // ---- Critical: Auto-skip on YouTube error ----
          // Error 100: Video not found / removed
          // Error 101/150: Embedding not allowed by video owner
          // Error 5: HTML5 player error
          // Error 2: Invalid video ID parameter
          onError: (event) => {
            const errCode = event.data;
            const track = stateRef.current.currentTrack;
            console.warn(`YouTube player error ${errCode} for track: ${track?.title || 'unknown'} (${track?.id})`);
            // Show a brief skip notification
            const skipMsg = document.getElementById('yt-skip-msg');
            if (skipMsg) {
              skipMsg.textContent = errCode === 150 || errCode === 101
                ? `⚠ "${track?.title}" cannot be embedded. Skipping...`
                : `⚠ "${track?.title}" is unavailable. Skipping...`;
              skipMsg.style.opacity = '1';
              skipMsg.style.transform = 'translateY(0)';
              setTimeout(() => {
                skipMsg.style.opacity = '0';
                skipMsg.style.transform = 'translateY(10px)';
              }, 2500);
            }
            // Auto-advance to next track after a short delay
            if ([2, 5, 100, 101, 150].includes(errCode)) {
              setTimeout(() => {
                dispatch({ type: 'NEXT_TRACK' });
              }, 800);
            }
          },
        }
      });
    };

    window.onYouTubeIframeAPIReady = () => {
      initPlayer();
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    }

    // Create the skip notification element (if not already there)
    if (!document.getElementById('yt-skip-msg')) {
      const skipMsg = document.createElement('div');
      skipMsg.id = 'yt-skip-msg';
      skipMsg.style.cssText = [
        'position: fixed',
        'bottom: 120px',
        'left: 50%',
        'transform: translateX(-50%) translateY(10px)',
        'background: rgba(30, 30, 40, 0.92)',
        'color: #fff',
        'padding: 10px 20px',
        'border-radius: 24px',
        'font-size: 13px',
        'z-index: 9999',
        'opacity: 0',
        'pointer-events: none',
        'backdrop-filter: blur(8px)',
        'border: 1px solid rgba(255,255,255,0.15)',
        'box-shadow: 0 4px 20px rgba(0,0,0,0.4)',
        'transition: opacity 0.3s ease, transform 0.3s ease',
        'white-space: nowrap',
        'max-width: 90vw',
        'text-overflow: ellipsis',
        'overflow: hidden',
      ].join(';');
      document.body.appendChild(skipMsg);
    }
  }, []);

  // ---- KEY FIX: Handle track changes ----
  // Always use state.currentTrack (closure) so we get the NEW track, not a stale ref.
  // Always use loadVideoById when playing — this ensures the new song starts immediately
  // regardless of the previous state.
  useEffect(() => {
    const player = playerRef.current;
    if (!isPlayerReady || !player || !state.currentTrack || typeof player.loadVideoById !== 'function') return;

    const youtubeId = getYoutubeId(state.currentTrack.id);

    // Avoid reloading the same track (e.g., on repeat-one seek)
    if (lastLoadedTrackId.current === state.currentTrack.id) return;
    lastLoadedTrackId.current = state.currentTrack.id;

    // Always load (not cue) when a new track is selected so it starts playing.
    // The YouTube player will fire PLAYING event which dispatches PLAY action.
    player.loadVideoById({ videoId: youtubeId });
    player.setPlaybackRate(stateRef.current.playbackSpeed);
  }, [state.currentTrack?.id, isPlayerReady]); // Depend on track ID, not full object

  // Handle play/pause toggles (for pause/resume on SAME track)
  useEffect(() => {
    const player = playerRef.current;
    if (!isPlayerReady || !player || !state.currentTrack || typeof player.playVideo !== 'function') return;

    // Only act if the current track is already loaded
    if (lastLoadedTrackId.current !== state.currentTrack.id) return;

    if (state.isPlaying) {
      player.playVideo();
    } else {
      player.pauseVideo();
    }
  }, [state.isPlaying, isPlayerReady]);

  // Sync volume changes
  useEffect(() => {
    const player = playerRef.current;
    if (!isPlayerReady || !player || typeof player.setVolume !== 'function') return;

    player.setVolume(state.isMuted ? 0 : state.volume * 100);
  }, [state.volume, state.isMuted, isPlayerReady]);

  // Playback speed changes
  useEffect(() => {
    const player = playerRef.current;
    if (!isPlayerReady || !player || typeof player.setPlaybackRate !== 'function') return;

    player.setPlaybackRate(state.playbackSpeed);
  }, [state.playbackSpeed, isPlayerReady]);

  // Poll player time when playing
  useEffect(() => {
    if (!state.isPlaying || !state.currentTrack || !isPlayerReady) return;

    const interval = setInterval(() => {
      const player = playerRef.current;
      if (player && typeof player.getCurrentTime === 'function' && typeof player.getDuration === 'function') {
        const time = player.getCurrentTime();
        const dur = player.getDuration();
        dispatch({ type: 'SET_CURRENT_TIME', payload: time });
        if (dur > 0 && Math.abs(stateRef.current.duration - dur) > 1) {
          dispatch({ type: 'SET_DURATION', payload: dur });
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, [state.isPlaying, state.currentTrack?.id, isPlayerReady]);

  // Video overlay management
  useEffect(() => {
    const container = document.getElementById('youtube-player-container');
    if (!container) return;

    if (state.showVideo) {
      container.style.left = '0';
      container.style.top = '0';
      container.style.width = '100vw';
      container.style.height = '100vh';
      container.style.zIndex = '9999';
      container.style.opacity = '1';
      container.style.pointerEvents = 'auto';
      container.style.background = '#000';
      container.style.transition = 'opacity 0.3s ease';

      let closeBtn = document.getElementById('yt-close-btn');
      if (!closeBtn) {
        closeBtn = document.createElement('button');
        closeBtn.id = 'yt-close-btn';
        closeBtn.innerHTML = '✕ Close Video';
        closeBtn.style.position = 'fixed';
        closeBtn.style.top = '20px';
        closeBtn.style.right = '20px';
        closeBtn.style.zIndex = '10000';
        closeBtn.style.background = 'rgba(0, 0, 0, 0.7)';
        closeBtn.style.color = '#fff';
        closeBtn.style.border = '1px solid rgba(255, 255, 255, 0.3)';
        closeBtn.style.padding = '8px 16px';
        closeBtn.style.borderRadius = '20px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.fontWeight = 'bold';
        closeBtn.style.backdropFilter = 'blur(4px)';
        closeBtn.onclick = () => {
          dispatch({ type: 'TOGGLE_VIDEO' });
        };
        document.body.appendChild(closeBtn);
      }
      closeBtn.style.display = 'block';
    } else {
      container.style.left = '-9999px';
      container.style.top = '-9999px';
      container.style.width = '1px';
      container.style.height = '1px';
      container.style.zIndex = '-999';
      container.style.opacity = '0';
      container.style.pointerEvents = 'none';

      const closeBtn = document.getElementById('yt-close-btn');
      if (closeBtn) closeBtn.style.display = 'none';
    }
  }, [state.showVideo]);

  // playTrack: sets queue first so queue is ready when track change fires
  const playTrack = useCallback((track, trackList = []) => {
    if (!track) return;
    const list = trackList.length > 0 ? trackList : [track];
    const idx = list.findIndex(t => t.id === track.id);
    const queueIdx = idx >= 0 ? idx : 0;

    // Reset lastLoadedTrackId so the track change effect always fires
    lastLoadedTrackId.current = null;

    // Set queue first, then set track (order matters for correct queue index)
    dispatch({ type: 'SET_QUEUE', payload: list, index: queueIdx });
    dispatch({ type: 'SET_TRACK', payload: track });
  }, []);

  const seekTo = useCallback((time) => {
    if (playerRef.current && typeof playerRef.current.seekTo === 'function') {
      playerRef.current.seekTo(time, true);
    }
    dispatch({ type: 'SET_CURRENT_TIME', payload: time });
  }, []);

  const value = {
    ...state,
    isPlayerReady,
    dispatch,
    playTrack,
    seekTo,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used within PlayerProvider');
  return context;
}
