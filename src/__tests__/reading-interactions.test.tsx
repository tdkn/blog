import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CodeBlock } from "~/components/code-block";
import { useMDXComponents } from "~/mdx-components";

const code = 'let greeting = "こんにちは"\nprint(greeting)';
const writeText = vi.fn<(text: string) => Promise<void>>();
const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");

describe("article reading interactions", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    writeText.mockReset().mockResolvedValue();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    if (originalClipboard) {
      Object.defineProperty(navigator, "clipboard", originalClipboard);
    } else {
      Reflect.deleteProperty(navigator, "clipboard");
    }
  });

  it("copies the code without including the language or controls", async () => {
    render(
      <CodeBlock data-language="swift">
        <code>{code}</code>
      </CodeBlock>,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "コピー" }));
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith(code);
    expect(screen.getByRole("status").textContent).toBe("コピーしました");

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(screen.getByRole("button", { name: "コピー" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("keeps copy recovery instructions until a retry succeeds", async () => {
    writeText.mockRejectedValueOnce(new Error("Clipboard permission denied"));
    render(
      <CodeBlock data-language="swift">
        <code>{code}</code>
      </CodeBlock>,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "コピー" }));
      await Promise.resolve();
    });
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.getByRole("status").textContent).toBe(
      "コピーできませんでした。コードを選択してコピーしてください。",
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "再試行" }));
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("status").textContent).toBe("コピーしました");
  });

  it("lets keyboard users focus code and table scroll containers", () => {
    const Table = useMDXComponents().table;
    if (typeof Table !== "function") {
      throw new TypeError("MDX table component is missing");
    }
    render(
      <>
        <CodeBlock data-language="swift">
          <code>{code}</code>
        </CodeBlock>
        <Table>
          <tbody>
            <tr>
              <td>Value</td>
            </tr>
          </tbody>
        </Table>
      </>,
    );

    for (const region of [
      screen.getByRole("region", { name: "swift コード" }),
      screen.getByRole("region", { name: "表" }),
    ]) {
      expect(region.tabIndex).toBe(0);
      region.focus();
      expect(document.activeElement).toBe(region);
    }
  });
});
