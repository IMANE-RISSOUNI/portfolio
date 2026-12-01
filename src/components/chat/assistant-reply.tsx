import { Fragment } from "react";

function emphasis(line: string) {
  return line
    .split("**")
    .map((part, i) =>
      i % 2 ? (
        <strong key={i}>{part}</strong>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
}

export function AssistantReply({
  text,
  partial,
}: {
  text: string;
  partial: boolean;
}) {
  // Hide a trailing half-delimiter until the next chunk arrives.
  const lines = (partial ? text.replace(/(?<!\*)\*$/, "") : text).split(
    /\r?\n/,
  );
  const blocks = [];
  let items: string[] = [];
  function flushList() {
    if (items.length)
      blocks.push(
        <ul key={blocks.length}>
          {items.map((item, i) => (
            <li key={i}>{emphasis(item)}</li>
          ))}
        </ul>,
      );
    items = [];
  }
  for (const line of lines) {
    const item = /^\s*[-*•]\s+(.+)$/.exec(line);
    if (item) items.push(item[1]);
    else {
      flushList();
      if (line.trim()) blocks.push(<p key={blocks.length}>{emphasis(line)}</p>);
    }
  }
  flushList();
  return <div className="chat-prose">{blocks}</div>;
}
