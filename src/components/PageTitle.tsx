export function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="pt-10 pb-12 sm:pt-16">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-xl/8 text-slate">{children}</div>}
    </div>
  )
}
