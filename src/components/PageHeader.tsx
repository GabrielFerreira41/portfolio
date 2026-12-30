export default function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="bg-udem-blue text-white">
      <div className="shell py-12 md:py-16">
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h1>
        {children ? <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-white/90">{children}</p> : null}
      </div>
    </header>
  );
}
