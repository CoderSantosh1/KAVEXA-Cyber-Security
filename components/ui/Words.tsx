/** A headline that arrives one word at a time. Plain CSS, so it also runs without JavaScript. */
export default function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          {i > 0 && " "}
          <span className="word" style={{ animationDelay: `${delay + i * 0.09}s` }}>{word}</span>
        </span>
      ))}
    </>
  );
}
