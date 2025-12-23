import { STORAGE_KEYS } from './constants.js';
import { StorageManager } from './storage.js';

export function useSettings(currentTheme, soundEnabled, selectedCardTheme, audioManager) {
    const toggleTheme = () => {
        currentTheme.value = currentTheme.value === 'dark' ? 'light' : 'dark';
        saveSettings();
        audioManager.click();
    };

    const toggleSound = () => {
        soundEnabled.value = !soundEnabled.value;
        audioManager.toggle(soundEnabled.value);
        saveSettings();
    };

    const saveSettings = () => {
        StorageManager.set(STORAGE_KEYS.SETTINGS, {
            theme: currentTheme.value,
            sound: soundEnabled.value,
            cardTheme: selectedCardTheme.value
        });
    };

    const loadSettings = () => {
        const settings = StorageManager.get(STORAGE_KEYS.SETTINGS, {});
        if (settings.theme) currentTheme.value = settings.theme;
        if (typeof settings.sound === 'boolean') soundEnabled.value = settings.sound;
        if (settings.cardTheme) selectedCardTheme.value = settings.cardTheme;
        audioManager.toggle(soundEnabled.value);
    };

    return {
        toggleTheme,
        toggleSound,
        saveSettings,
        loadSettings
    };
}
