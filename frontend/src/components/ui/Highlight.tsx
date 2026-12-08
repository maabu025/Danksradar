/** Shows `text` with the words in `highlight` in the orange-to-blue gradient. */
export function Highlight({ text, highlight, dark = false }: { text: string; highlight?: string; dark?: boolean }) {
  const i = highlight ? text.lastIndexOf(highlight) : -1
  if (!highlight || i === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <span className={dark ? 'text-grad' : 'text-grad-light'}>{highlight}</span>
      {text.slice(i + highlight.length)}
    </>
  )
}
