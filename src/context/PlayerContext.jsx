import { createContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const PlayerContext = createContext();

const PlayerContextProvider = ({ children }) => {
  const audioRef = useRef(null);
  const seekBg = useRef(null);
  const seekBar = useRef(null);

  const url = "https://spotify-backend-gn7z.onrender.com";

  // --- STATES ---
  const [searchTerm, setSearchTerm] = useState("");
  const [songsData, setSongsData] = useState([]);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);
  const [albumsData, setAlbumsData] = useState([]); // ✅ Correct Plural Name
  const [track, setTrack] = useState(null);
  const [playStatus, setPlayStatus] = useState(false);
  const [time, setTime] = useState({
    currentTime: { minute: 0, second: 0 },
    totalTime: { minute: 0, second: 0 },
  });

  const [isShuffle, setIsShuffle] = useState(false);
  const [isLoop, setIsLoop] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const [userData, setUserData] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : { name: "", profileImage: null };
  });

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
    localStorage.setItem("userData", JSON.stringify(userData));
  }, [isLoggedIn, userData]);
  // --- LOCAL STORAGE STATES ---
  const [myPlaylist, setMyPlaylist] = useState(() => {
    const saved = localStorage.getItem("myPlaylist");
    return saved ? JSON.parse(saved) : [];
  });

  const [likedSongs, setLikedSongs] = useState(() => {
    const saved = localStorage.getItem("likedSongs");
    return saved ? JSON.parse(saved) : [];
  });

  const [allPlaylists, setAllPlaylists] = useState(() => {
    const saved = localStorage.getItem("allPlaylists");
    return saved
      ? JSON.parse(saved)
      : [{ id: 1, name: "My Playlist #1", songs: [] }];
  });

  // UseEffect માં ચેક કર
  // --- PlayerContext.jsx નો આ ભાગ અપડેટ કરો ---

  // જ્યારે ગીત બદલાય ત્યારે વીડિયો જો અવેલેબલ હોય તો બાય-ડિફોલ્ટ સાઇડબાર ઓપન રાખવો
  useEffect(() => {
    if (track && track.video) {
      setIsVideoVisible(true);
      // setIsRightSidebarOpen(true); // જો તમારે ગીત બદલાતા જ ઓપન કરી દેવું હોય તો આ અનકમેન્ટ કરો
    } else {
      setIsVideoVisible(false);
    }
  }, [track]);

  // --- LOCAL STORAGE EFFECTS ---
  useEffect(() => {
    localStorage.setItem("myPlaylist", JSON.stringify(myPlaylist));
  }, [myPlaylist]);
  useEffect(() => {
    localStorage.setItem("likedSongs", JSON.stringify(likedSongs));
  }, [likedSongs]);
  useEffect(() => {
    localStorage.setItem("allPlaylists", JSON.stringify(allPlaylists));
  }, [allPlaylists]);

  // --- HELPER FUNCTION ---
  const normalizeSong = (song) => ({
    ...song,
    audio: song.audio || song.file || "",
    _id: song._id || song.id,
  });

  // --- PLAYLIST FUNCTIONS ---
  const addToMyPlaylist = (song) => {
    const normalizedSong = normalizeSong(song);
    if (myPlaylist.some((s) => s._id === normalizedSong._id)) {
      toast.info("Already in playlist!");
      return;
    }
    setMyPlaylist((prev) => [...prev, normalizedSong]);
    toast.success("Added to My Playlist");
  };

  const createNewPlaylist = () => {
    const newId = Date.now();
    const newPlaylist = {
      id: newId,
      name: `My Playlist #${allPlaylists.length + 1}`,
      songs: [],
    };
    setAllPlaylists([...allPlaylists, newPlaylist]);
    toast.success("New Playlist Created!");
  };

  const addSongToPlaylist = (playlistId, song) => {
    const playlist = allPlaylists.find((p) => p.id === playlistId);
    if (!playlist) return;
    if (playlist.songs.some((s) => s._id === song._id)) {
      toast.info("Song already in playlist!");
      return;
    }
    setAllPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId ? { ...p, songs: [...p.songs, song] } : p,
      ),
    );
    toast.success(`Added to ${playlist.name}`);
  };

  // --- સુધારેલું removeFromPlaylist ફંક્શન ---
  const removeFromPlaylist = (songId, playlistId = null) => {
    if (playlistId) {
      // 🚀 જો playlistId હોય, તો allPlaylists માંથી ગીત કાઢો
      setAllPlaylists((prev) =>
        prev.map((playlist) => {
          if (playlist.id === Number(playlistId)) {
            return {
              ...playlist,
              songs: playlist.songs.filter((song) => song._id !== songId),
            };
          }
          return playlist;
        }),
      );
      toast.success("Removed from Playlist");
    } else {
      // 🚀 જો playlistId ન હોય, તો myPlaylist માંથી ગીત કાઢો
      setMyPlaylist((prev) => prev.filter((song) => song._id !== songId));
      toast.success("Removed from My Playlist");
    }
  };

  const toggleLike = (song) => {
    if (likedSongs.some((s) => s._id === song._id)) {
      setLikedSongs((prev) => prev.filter((s) => s._id !== song._id));
      toast.success("Removed from Liked Songs");
    } else {
      setLikedSongs((prev) => [...prev, song]);
      toast.success("Added to Liked Songs");
    }
  };

  // --- AUDIO CONTROLS ---
  const play = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setPlayStatus(true);
    }
  };
  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayStatus(false);
    }
  };

  const playWithId = async (idOrIndex) => {
    let song;
    if (typeof idOrIndex === "number" && songsData[idOrIndex]) {
      song = normalizeSong(songsData[idOrIndex]);
    } else {
      song = songsData.find((s) => s._id === idOrIndex || s.id === idOrIndex);
    }

    if (song) {
      setTrack(song);

      // ✅ setTimeout અથવા oncanplay નો ઉપયોગ કરો જેથી React ને સ્ટેટ અપડેટ કરવાનો સમય મળે
      if (audioRef.current) {
        audioRef.current.src = song.file;

        const playAudio = () => {
          audioRef.current
            .play()
            .then(() => setPlayStatus(true))
            .catch((err) => console.log("Playback error:", err));
        };

        // જ્યારે ઓડિયો લોડ થઈ જાય ત્યારે જ પ્લે કરવું
        audioRef.current.oncanplay = playAudio;
      }
    }
  };
  const toggleShuffle = () => setIsShuffle((prev) => !prev);
  const toggleLoop = () => setIsLoop((prev) => !prev);

  const next = () => {
    if (!track || songsData.length === 0) return;
    if (isShuffle) {
      playWithId(Math.floor(Math.random() * songsData.length));
    } else {
      const index = songsData.findIndex((s) => (s._id || s.id) === track._id);
      index < songsData.length - 1 ? playWithId(index + 1) : playWithId(0);
    }
  };

  const previous = () => {
    if (!track) return;
    const index = songsData.findIndex((s) => (s._id || s.id) === track._id);
    index > 0 ? playWithId(index - 1) : playWithId(songsData.length - 1);
  };

  const seekSong = (e) => {
    if (!audioRef.current || !seekBg.current) return;
    audioRef.current.currentTime =
      ((e.clientX - seekBg.current.getBoundingClientRect().left) /
        seekBg.current.getBoundingClientRect().width) *
      audioRef.current.duration;
  };

  const changeVolume = (e) => {
    if (audioRef.current) audioRef.current.volume = e.target.value / 100;
  };

  // --- DATA FETCHING ---
  const getSongsData = async () => {
    try {
      const res = await axios.get(`${url}/api/song/list`);
      const songs = res.data.songs?.map(normalizeSong) || [];
      setSongsData(songs);
      if (songs.length && !track) setTrack(songs[0]);
    } catch (error) {
      console.error("Failed to fetch songs", error);
    }
  };

  const getAlbumsData = async () => {
    try {
      const res = await axios.get(`${url}/api/album/list`);
      setAlbumsData(res.data.albums || []);
    } catch (error) {
      console.error("Failed to fetch albums", error);
    }
  };

  useEffect(() => {
    getSongsData();
    getAlbumsData();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleEnded = () => {
      isLoop ? ((audio.currentTime = 0), audio.play()) : next();
    };
    const updateTime = () => {
      if (!audio.duration || !seekBar.current) return;
      seekBar.current.style.width =
        (audio.currentTime / audio.duration) * 100 + "%";
      setTime({
        currentTime: {
          minute: Math.floor(audio.currentTime / 60),
          second: Math.floor(audio.currentTime % 60),
        },
        totalTime: {
          minute: Math.floor(audio.duration / 60),
          second: Math.floor(audio.duration % 60),
        },
      });
    };
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("timeupdate", updateTime);
    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("timeupdate", updateTime);
    };
  }, [track, isShuffle, isLoop, songsData]);

  const contextValue = {
    audioRef,
    seekBg,
    seekBar,
    track,
    playStatus,
    time,
    play,
    pause,
    playWithId,
    previous,
    next,
    seekSong,
    changeVolume,
    songsData,
    albumsData,
    isShuffle,
    toggleShuffle,
    isLoop,
    toggleLoop,
    searchTerm,
    setSearchTerm,
    addToMyPlaylist,
    myPlaylist,
    removeFromPlaylist,
    allPlaylists,
    createNewPlaylist,
    addSongToPlaylist,
    likedSongs,
    toggleLike,
    isVideoVisible,
    isRightSidebarOpen,
    setIsRightSidebarOpen,
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
