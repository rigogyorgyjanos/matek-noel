import { useCallback, useEffect, useSyncExternalStore } from "react";

type VoiceStatus = "AVAILABLE" | "MISSING" | "UNKNOWN";

const isSupported = () => "speechSynthesis" in window;

const findHungarianVoice = () =>
    window.speechSynthesis
        .getVoices()
        .find((voice) => voice.lang.toLowerCase().startsWith("hu"));

// A böngészők később töltik be a hangokat, addig a lista üres
const getVoiceStatus = (): VoiceStatus => {
    if (!isSupported()) {
        return "MISSING";
    }

    if (window.speechSynthesis.getVoices().length === 0) {
        return "UNKNOWN";
    }

    return findHungarianVoice() ? "AVAILABLE" : "MISSING";
};

const subscribe = (onChange: () => void) => {
    if (!isSupported()) {
        return () => {};
    }

    const speech = window.speechSynthesis;
    speech.addEventListener?.("voiceschanged", onChange);

    return () =>
        speech.removeEventListener?.("voiceschanged", onChange);
};

export const useHungarianSpeech = () => {
    const voiceStatus = useSyncExternalStore(
        subscribe,
        getVoiceStatus,
    );

    const stop = useCallback(() => {
        if (isSupported()) {
            window.speechSynthesis.cancel();
        }
    }, []);

    const speak = useCallback(
        (text: string, rate: number) => {
            if (!isSupported()) {
                return;
            }

            stop();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = "hu-HU";
            utterance.voice = findHungarianVoice() ?? null;
            utterance.rate = rate;
            window.speechSynthesis.speak(utterance);
        },
        [stop],
    );

    useEffect(() => stop, [stop]);

    return { voiceStatus, speak, stop };
};
