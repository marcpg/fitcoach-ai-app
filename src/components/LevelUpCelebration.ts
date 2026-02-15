import confetti from "canvas-confetti";
import { toast } from "sonner";

export function triggerLevelUp(levelTitle: string) {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.65 },
    colors: ["#39FF14", "#2bcc10", "#f5f5f5", "#a3a3a3"],
    gravity: 1.2,
    scalar: 0.9,
    drift: 0,
  });

  // Second burst slightly delayed for layered effect
  setTimeout(() => {
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.6, x: 0.55 },
      colors: ["#39FF14", "#2bcc10"],
      gravity: 1.4,
      scalar: 0.7,
    });
  }, 150);

  toast("Level Up!", {
    description: `You're now a ${levelTitle}`,
    duration: 4000,
  });
}
