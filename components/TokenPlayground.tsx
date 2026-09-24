"use client";
import { useState } from "react";

// Verification aid: change one token at runtime and watch every instance move.
export function TokenPlayground() {
  const [v, setV] = useState("#ff5722");
  return (
    <label className="inline-flex items-center gap-3 text-sm">
      Override <code>--bb-accent</code>
      <input
        type="color"
        value={v}
        onChange={(e) => {
          setV(e.target.value);
          document.documentElement.style.setProperty("--bb-accent", e.target.value);
        }}
      />
      <button className="underline" onClick={() => { setV("#ff5722"); document.documentElement.style.removeProperty("--bb-accent"); }}>reset</button>
    </label>
  );
}
