export function useUI() {
    const getConfettiStyle = (n) => {
        const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
        return {
            left: `${Math.random() * 100}%`,
            backgroundColor: colors[n % colors.length],
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`
        };
    };

    return { getConfettiStyle };
}
