export function CodeOutput({ text }: { text: string }) {
  return (
    <pre
      tabIndex={0}
      aria-label="output"
      className="max-w-3xl overflow-x-auto bg-panel p-4 font-mono text-sm/6 text-white"
    >
      {text}
    </pre>
  )
}
