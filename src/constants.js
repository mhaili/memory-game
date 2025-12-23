export const STORAGE_KEYS = {
    LEADERBOARD: 'memoryGame_leaderboard',
    SETTINGS: 'memoryGame_settings',
    STATS: 'memoryGame_stats'
};

export const CARD_THEMES = {
    animals: {
        id: 'animals',
        name: 'Animaux',
        preview: '🐶',
        symbols: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆']
    },
    food: {
        id: 'food',
        name: 'Nourriture',
        preview: '🍕',
        symbols: ['🍕', '🍔', '🍟', '🌭', '🍿', '🧁', '🍩', '🍪', '🎂', '🍰', '🍫', '🍬', '🍭', '🍮', '🍯', '🍎', '🍊', '🍋', '🍌', '🍉']
    },
    sports: {
        id: 'sports',
        name: 'Sports',
        preview: '⚽',
        symbols: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥊', '🥋', '🎿', '⛷️', '🏂', '🏋️', '🤸', '🤾', '⛳', '🏌️']
    },
    tech: {
        id: 'tech',
        name: 'Tech',
        preview: '💻',
        symbols: ['💻', '🖥️', '⌨️', '🖱️', '💾', '💿', '📱', '📲', '☎️', '📞', '📠', '📺', '📻', '🎮', '🕹️', '🎧', '🎤', '🎬', '📷', '📹']
    },
    nature: {
        id: 'nature',
        name: 'Nature',
        preview: '🌸',
        symbols: ['🌸', '💐', '🌷', '🌹', '🌺', '🌻', '🌼', '🌱', '🌲', '🌳', '🌴', '🌵', '🍀', '🍁', '🍂', '🍃', '🌾', '🌿', '☘️', '🪴']
    }
};

export const DIFFICULTIES = [
    { id: 'easy', name: 'Facile', cards: 8, pairs: 4, stars: 1, icon: '🌟', hints: 3 },
    { id: 'medium', name: 'Moyen', cards: 16, pairs: 8, stars: 2, icon: '⚡', hints: 2 },
    { id: 'hard', name: 'Difficile', cards: 24, pairs: 12, stars: 3, icon: '🔥', hints: 1 },
    { id: 'expert', name: 'Expert', cards: 30, pairs: 15, stars: 4, icon: '💀', hints: 0 }
];
