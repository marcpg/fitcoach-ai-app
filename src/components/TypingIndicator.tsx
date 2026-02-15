"use client";

export default function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-surface rounded-2xl px-5 py-4 flex items-center gap-[6px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-[7px] h-[7px] rounded-full bg-accent/70 animate-bounce"
            style={{ animationDelay: `${i * 150}ms`, animationDuration: "0.8s" }}
          />
        ))}
      </div>
    </div>
  );
}
