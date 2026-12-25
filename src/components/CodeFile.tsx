import { CopyText } from '@/components/CopyText'

/** Long code stays folded, so it does not bury the text around it. */
export function CodeFile({ code, file }: { code: string; file: string }) {
  return (
    <details>
      <summary className="cursor-pointer font-semibold">
        Show the code, {code.split('\n').length} lines
      </summary>
      <p className="my-4">
        Save it as <code className="font-mono text-base">{file}</code> and run it with Python.
      </p>
      <CopyText text={code} name={file} />
    </details>
  )
}
