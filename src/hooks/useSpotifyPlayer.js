import { useEffect, useRef, useState, useCallback } from "react";

const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID || "YOUR_CLIENT_ID_HERE";
const REDIRECT_URI = import.meta.env.VITE_SPOTIFY_REDIRECT_URI || `${window.location.origin}/callback`;
const SCOPES = "streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state";

const AUTH_URL = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=token&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}&show_dialog=true`;

export function useSpotifyPlayer() {
  const [token, setToken] = useState(null);
  const [deviceId, setDeviceId] = useState(null);
  const [player, setPlayer] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const playerRef = useRef(null);

  // Extract token from URL hash
  useEffect(() => {
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash);
    const accessToken = params.get("access_token");
    if (accessToken) {
      setToken(accessToken);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (!token) {
      const stored = localStorage.getItem("spotify_token");
      if (stored) setToken(stored);
    }
  }, [token]);

  // Save token
  useEffect(() => {
    if (token) localStorage.setItem("spotify_token", token);
  }, [token]);

  // Load Spotify Web Playback SDK
  useEffect(() => {
    if (!token) return;

    if (window.Spotify) {
      initPlayer();
    } else {
      const script = document.createElement("script");
      script.src = "https://sdk.scdn.co/spotify-player.js";
      script.async = true;
      script.onload = initPlayer;
      document.body.appendChild(script);
      return () => document.body.removeChild(script);
    }
  }, [token]);

  const initPlayer = () => {
    if (playerRef.current) return;

    const newPlayer = new window.Spotify.Player({
      name: "Helena's Son Player",
      getOAuthToken: (cb) => cb(token),
      volume: volume,
    });

    newPlayer.addListener("ready", ({ device_id }) => {
      console.log("Ready with Device ID", device_id);
      setDeviceId(device_id);
      setIsReady(true);
      // Transfer playback to this device
      transferPlayback(device_id);
    });

    newPlayer.addListener("not_ready", ({ device_id }) => {
      console.log("Device ID has gone offline", device_id);
      setIsReady(false);
    });

    newPlayer.addListener("player_state_changed", (state) => {
      if (!state) return;
      setCurrentTrack(state.track_window.current_track);
      setIsPlaying(!state.paused);
      setVolume(state.volume);
    });

    newPlayer.addListener("initialization_error", (e) => console.error("Init error", e));
    newPlayer.addListener("authentication_error", (e) => {
      console.error("Auth error", e);
      localStorage.removeItem("spotify_token");
      setToken(null);
    });
    newPlayer.addListener("account_error", (e) => console.error("Account error", e));
    newPlayer.addListener("playback_error", (e) => console.error("Playback error", e));

    newPlayer.connect();
    playerRef.current = newPlayer;
    setPlayer(newPlayer);
  };

  const transferPlayback = async (deviceId) => {
    try {
      await fetch("https://api.spotify.com/v1/me/player", {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ device_ids: [deviceId], play: false }),
      });
    } catch (e) {
      console.error("Transfer playback failed", e);
    }
  };

  const playTrack = useCallback(async (trackUri) => {
    if (!deviceId || !token) return;
    try {
      await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ uris: [trackUri] }),
      });
    } catch (e) {
      console.error("Play track failed", e);
    }
  }, [deviceId, token]);

  const togglePlay = useCallback(async () => {
    if (!deviceId || !token) return;
    const endpoint = isPlaying ? "pause" : "play";
    try {
      await fetch(`https://api.spotify.com/v1/me/player/${endpoint}?device_id=${deviceId}`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${token}` },
      });
    } catch (e) {
      console.error(`${endpoint} failed`, e);
    }
  }, [deviceId, token, isPlaying]);

  const setVolumeLevel = useCallback(async (vol) => {
    if (!deviceId || !token) return;
    try {
      await fetch(`https://api.spotify.com/v1/me/player/volume?volume_percent=${Math.round(vol * 100)}&device_id=${deviceId}`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${token}` },
      });
      setVolume(vol);
    } catch (e) {
      console.error("Set volume failed", e);
    }
  }, [deviceId, token]);

  const login = () => {
    window.location.href = AUTH_URL;
  };

  const logout = () => {
    localStorage.removeItem("spotify_token");
    setToken(null);
    setDeviceId(null);
    setIsReady(false);
    if (playerRef.current) {
      playerRef.current.disconnect();
      playerRef.current = null;
    }
  };

  return {
    token,
    deviceId,
    isReady,
    currentTrack,
    isPlaying,
    volume,
    playTrack,
    togglePlay,
    setVolume: setVolumeLevel,
    login,
    logout,
  };
}