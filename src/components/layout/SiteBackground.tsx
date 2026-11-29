export function SiteBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -inset-[20%]">
        <div className="bg-blob absolute left-[8%] top-[10%] h-[38vmax] w-[38vmax] rounded-full bg-[radial-gradient(circle,rgba(222,113,120,0.20),transparent_65%)] blur-3xl" />
        <div className="bg-blob absolute right-[6%] top-[30%] h-[42vmax] w-[42vmax] rounded-full bg-[radial-gradient(circle,rgba(226,168,136,0.22),transparent_65%)] blur-3xl" />
        <div className="bg-blob absolute bottom-[8%] left-[30%] h-[36vmax] w-[36vmax] rounded-full bg-[radial-gradient(circle,rgba(129,44,75,0.12),transparent_65%)] blur-3xl" />
      </div>

      {/* Faint data dot grid */}
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(129,44,75,0.10)_1px,transparent_1.2px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black_30%,transparent_85%)]" />
    </div>
  );
}
