import { Fragment } from "react";
import type { Em } from "@/i18n/dictionaries/en";

/**
 * Text with "\n" turned into line breaks. Each break keeps a space before the
 * <br>, so the text reads "software that", not "softwarethat", to screen
 * readers and search engines; a space at the end of a line takes no room.
 */
export function Lines({ text }: { text: string }) {
  const parts = text.split("\n");
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i < parts.length - 1 ? `${part.trimEnd()} ` : part}
          {i < parts.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}

/** A headline with one phrase in italic orange (styled by `.display em`). */
export function EmText({ value }: { value: Em }) {
  return (
    <>
      <Lines text={value.before} />
      <em>
        <Lines text={value.em} />
      </em>
      {value.after && <Lines text={value.after} />}
    </>
  );
}
