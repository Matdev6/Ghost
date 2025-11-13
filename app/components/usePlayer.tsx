"use client";
import { createContext, useContext, useState, useRef, useEffect } from "react";

type PlayerContextType = {
    currentBeat: { name: string; url: string } | null;
    isPlaying: boolean;
    playBeat: (beat: { name: string; url: string }) => void;
    togglePlay: () => void;
    progress: number;
    duration: number;
};

const PlayerContext = createContext<PlayerContextType | null>(null);

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentBeat, setCurrentBeat] = useState<{ name: string; url: string } | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Atualiza progresso conforme o tempo passa
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => setProgress(audio.currentTime);
        const setAudioDuration = () => setDuration(audio.duration);

        audio.addEventListener("timeupdate", updateProgress);
        audio.addEventListener("loadedmetadata", setAudioDuration);

        return () => {
            audio.removeEventListener("timeupdate", updateProgress);
            audio.removeEventListener("loadedmetadata", setAudioDuration);
        };
    }, [currentBeat]);

    const playBeat = (beat: { name: string; url: string }) => {
        if (audioRef.current) {
            audioRef.current.pause();
        }

        const newAudio = new Audio(beat.url);
        audioRef.current = newAudio;
        setCurrentBeat(beat);
        setIsPlaying(true);
        newAudio.play();

        newAudio.addEventListener("ended", () => {
            setIsPlaying(false);
            setProgress(0);
        });
    };

    const togglePlay = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            audio.play();
            setIsPlaying(true);
        }
    };

    return (
        <PlayerContext.Provider
            value={{ currentBeat, isPlaying, playBeat, togglePlay, progress, duration }}
        >
            {children}
        </PlayerContext.Provider>
    );
};

export const usePlayer = () => {
    const ctx = useContext(PlayerContext);
    if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
    return ctx;
};
