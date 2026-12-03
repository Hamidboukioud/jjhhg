interface FormReceivedPageProps {
  onNavigateHome: () => void;
}

export function FormReceivedPage({ onNavigateHome }: FormReceivedPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f4efe5] px-4 text-center text-[#332d25]">
      <div className="max-w-md border border-[#ded5c4] bg-[#faf6ee] p-10 shadow-sm">
        <p className="text-xs tracking-wider text-[#8a7350] uppercase">
          RAIL Studio
        </p>
        <h1 className="mt-2 font-serif-display text-3xl text-[#332d25]">
          Message Received.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#7d7263]">
          Thank you for writing to our studio desk. Our team will respond within one business day.
        </p>
        <button
          type="button"
          onClick={onNavigateHome}
          className="mt-6 cursor-pointer border border-[#332d25] bg-[#332d25] px-6 py-3 text-xs font-medium tracking-wider text-[#f4efe5] uppercase hover:bg-[#494035]"
        >
          Return to Rail
        </button>
      </div>
    </div>
  );
}
