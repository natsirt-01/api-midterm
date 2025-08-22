"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Check, Copy } from "lucide-react"; // ✅ Import Copy icon too

type Props = {
  value: string;
  ariaLabel?: string;
};

export default function CopyButton({
  value,
  ariaLabel = "Copy to Clipboard",
}: Props) {
  const [ok, setOk] = useState(false);

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setOk(true);
        setTimeout(() => setOk(false), 2000);
      }}
      aria-label={ariaLabel}
    >
      {ok ? (
       <div className="flex flex-row items-center gap-2">
        <Check className="h-4 w-4" /> Copied
       </div>
       ) : ( 
       <div className="flex flex-row items-center gap-2">
        <Copy className="h-4 w-4" /> Copy
       </div>
       )}
    </Button>
  );
}
