"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PlayerProps {
    src?: string | null;
    name?: string;
    img?: string;
}

export default function Player({ src }: PlayerProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentSrc, setCurrentSrc] = useState<string | null>(null);

    useEffect(() => {
        if (!src) return;

        if (audioRef.current && currentSrc === src) {
            audioRef.current.play();
            setIsPlaying(true);
            return;
        }

        if (audioRef.current) {
            audioRef.current.pause();
        }

        const audio = new Audio(src);
        audioRef.current = audio;
        setCurrentSrc(src);

        audio.play();
        setIsPlaying(true);

        audio.onloadedmetadata = () => setDuration(audio.duration);
        audio.ontimeupdate = () => setProgress((audio.currentTime / audio.duration) * 100);
        audio.onended = () => setIsPlaying(false);

        return () => {
            audio.pause();
            audioRef.current = null;
            setIsPlaying(false);
        };
    }, [src]);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    // Função para clicar na barra e ir para a posição
    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (!audioRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const newProgress = clickX / rect.width;
        audioRef.current.currentTime = newProgress * audioRef.current.duration;
        setProgress(newProgress * 100);
    };

    return (
        <AnimatePresence>
            {src && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-0 left-0 w-full bg-[#2b0047] text-white flex items-center justify-between px-6 py-3 z-50"
                >
                    <div className="flex items-center gap-3 w-full">
                        <button
                            onClick={togglePlay}
                            className="bg-[#BB00FF] hover:bg-[#9b00d9] transition p-2 rounded-full"
                        >
                            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                        </button>

                        <div className="flex flex-col w-full">
                            {/* Barra de progresso clicável */}
                            <div
                                className="h-1 bg-white/30 rounded-full overflow-hidden w-full cursor-pointer"
                                onClick={handleProgressClick}
                            >
                                <div
                                    className="h-1 bg-[#BB00FF] transition-all"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <span className="text-xs mt-1 text-white/70">
                                {formatTime((progress / 100) * duration)} / {formatTime(duration)}
                            </span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function formatTime(sec: number) {
    if (!sec || isNaN(sec)) return "0:00";
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}
