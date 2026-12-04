export const cn = (...parts: Array<string | false | null | undefined>) =>
  parts.filter((part): part is string => typeof part === "string" && part.length > 0).join(" ");

export const layerClass = "absolute top-0 left-0";
