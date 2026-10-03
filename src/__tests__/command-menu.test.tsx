import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CommandMenu } from "~/components/command-menu";

const { push } = vi.hoisted(() => ({ push: vi.fn<(href: string) => void>() }));

vi.mock(import("next/navigation"), () => ({
  usePathname: () => "/",
  useRouter: () => ({
    back: vi.fn<() => void>(),
    bfcacheId: "test-route",
    forward: vi.fn<() => void>(),
    prefetch: vi.fn<(href: string) => void>(),
    push,
    refresh: vi.fn<() => void>(),
    replace: vi.fn<(href: string) => void>(),
  }),
}));

vi.mock(import("~/contexts/posts-context"), () => ({
  usePostsContext: () => ({
    error: false,
    loading: false,
    posts: [],
  }),
}));

const openMenu = () => {
  fireEvent.keyDown(document, { key: "k", metaKey: true });
};

describe(CommandMenu, () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        disconnect = vi.fn<() => void>();

        observe = vi.fn<() => void>();

        unobserve = vi.fn<() => void>();
      },
    );
    Object.defineProperty(Element.prototype, "scrollIntoView", {
      configurable: true,
      value: vi.fn<() => void>(),
    });
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.unstubAllGlobals();
    Reflect.deleteProperty(Element.prototype, "scrollIntoView");
  });

  it("labels the input and keeps the dialog title inside the dialog", () => {
    render(<CommandMenu />);
    openMenu();

    const dialog = screen.getByRole("dialog", { name: "Command Menu" });

    expect(within(dialog).getByRole("heading", { name: "Command Menu" })).toBeTruthy();
    expect(within(dialog).getByRole("combobox", { name: "記事・コマンドを検索" })).toBeTruthy();
    expect(within(dialog).getByRole("button", { name: "検索を閉じる" })).toBeTruthy();
  });

  it.each(["close button", "Escape", "shortcut", "outside press"])(
    "clears the search after closing with %s",
    async (method) => {
      render(<CommandMenu />);
      openMenu();
      const input = screen.getByRole("combobox");

      fireEvent.change(input, { target: { value: "missing article" } });

      if (method === "close button") {
        fireEvent.click(screen.getByRole("button", { name: "検索を閉じる" }));
      } else if (method === "Escape") {
        fireEvent.keyDown(input, { key: "Escape" });
      } else if (method === "shortcut") {
        fireEvent.keyDown(document, { ctrlKey: true, key: "k" });
      } else {
        fireEvent.click(document.body);
      }

      await waitFor(() => {
        expect(screen.queryByRole("dialog")).toBeNull();
      });
      openMenu();

      expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("");
    },
  );

  it("keeps the menu open while dismissing an IME composition", () => {
    render(<CommandMenu />);
    openMenu();
    const input = screen.getByRole("combobox");

    fireEvent.change(input, { target: { value: "記事" } });
    fireEvent.keyDown(input, { isComposing: true, key: "Escape" });
    fireEvent.compositionStart(input);
    fireEvent.keyDown(input, { isComposing: true, key: "Escape" });
    fireEvent.keyDown(input, { isComposing: true, key: "k", metaKey: true });

    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByRole<HTMLInputElement>("combobox").value).toBe("記事");
  });

  it("returns focus to the control used before opening search", async () => {
    render(
      <>
        <button onClick={openMenu} type="button">
          Search
        </button>
        <CommandMenu />
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Search" });

    trigger.focus();
    fireEvent.click(trigger);
    await waitFor(() => {
      expect(document.activeElement).toBe(screen.getByRole("combobox"));
    });
    fireEvent.click(screen.getByRole("button", { name: "検索を閉じる" }));

    await waitFor(() => {
      expect(document.activeElement).toBe(trigger);
    });
  });

  it("does not select a command when pressing Enter on the close button", () => {
    render(<CommandMenu />);
    openMenu();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "Home" } });
    const closeButton = screen.getByRole("button", { name: "検索を閉じる" });

    expect(screen.getByRole("option", { name: "Home" }).getAttribute("aria-selected")).toBe("true");
    closeButton.focus();

    expect(fireEvent.keyDown(closeButton, { key: "Enter" })).toBeTruthy();
    expect(push).not.toHaveBeenCalled();
    fireEvent.click(closeButton);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not consume Escape when closed", () => {
    render(<CommandMenu />);

    expect(fireEvent.keyDown(document, { key: "Escape" })).toBeTruthy();
  });
});
