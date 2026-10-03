"use client";

/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Scroll containers need keyboard focus for arrow-key scrolling. */

import { CheckIcon, CopyIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "~/lib/utils";

const PLAIN_TEXT_LANGUAGES = new Set(["plaintext", "text", "txt"]);

type CopyStatus = "copied" | "failed" | "idle";

const copyLabels: Record<CopyStatus, string> = {
  copied: "コピーしました",
  failed: "再試行",
  idle: "コピー",
};

const copyAnnouncements: Record<CopyStatus, string> = {
  copied: "コピーしました",
  failed: "コピーできませんでした。コードを選択してコピーしてください。",
  idle: "",
};

type CodeBlockProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
};

const CodeBlock = ({ className, ...props }: CodeBlockProps) => {
  const preRef = useRef<HTMLPreElement>(null);
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<CopyStatus>("idle");
  const language = props["data-language"];
  const languageLabel =
    language === undefined || PLAIN_TEXT_LANGUAGES.has(language) ? "text" : language;

  const clearResetTimeout = () => {
    if (resetTimeoutRef.current !== null) {
      clearTimeout(resetTimeoutRef.current);
    }
  };

  useEffect(() => clearResetTimeout, []);

  const showStatus = (nextStatus: CopyStatus) => {
    setStatus(nextStatus);
    clearResetTimeout();
    if (nextStatus === "copied") {
      resetTimeoutRef.current = setTimeout(() => {
        setStatus("idle");
      }, 2000);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preRef.current?.textContent ?? "");
      showStatus("copied");
    } catch {
      showStatus("failed");
    }
  };

  return (
    <div className="group/code rounded-lg bg-muted">
      <div className="flex min-h-10 items-center justify-between gap-3 rounded-t-lg bg-muted-strong py-1 pr-1 pl-4 font-mono text-[13px] tracking-normal text-muted-foreground">
        <span>{languageLabel}</span>
        <button
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 font-sans text-[13px] font-semibold text-muted-foreground opacity-0 transition-[opacity,background-color,color] duration-120 ease-soft group-focus-within/code:opacity-100 group-hover/code:opacity-100 hover:bg-background hover:text-foreground pointer-coarse:h-11 pointer-coarse:opacity-100 data-[status=copied]:opacity-100 data-[status=failed]:opacity-100"
          data-status={status}
          onClick={() => {
            void handleCopy();
          }}
          type="button"
        >
          {status === "copied" ? (
            <CheckIcon aria-hidden="true" className="size-3.5" />
          ) : (
            <CopyIcon aria-hidden="true" className="size-3.5" />
          )}
          {copyLabels[status]}
        </button>
      </div>
      <output
        aria-live="polite"
        className={
          status === "failed"
            ? "block px-4 pt-3 font-sans text-sm leading-[1.7] tracking-normal text-destructive"
            : "sr-only"
        }
      >
        {copyAnnouncements[status]}
      </output>
      <section
        aria-label={`${languageLabel} コード`}
        className="overflow-x-auto rounded-b-lg"
        tabIndex={0}
      >
        <pre className={cn(className)} ref={preRef} {...props} />
      </section>
    </div>
  );
};

export { CodeBlock };
