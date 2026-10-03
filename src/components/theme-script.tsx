import { themeScript } from "~/lib/theme";

const ThemeScript = () => (
  // oxlint-disable-next-line react/no-danger -- The theme class must be set by an inline script before first paint to avoid a flash of the wrong theme.
  <script dangerouslySetInnerHTML={{ __html: themeScript }} />
);

export { ThemeScript };
