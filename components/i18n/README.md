# Translations

The website has i18n support via `@tobio0310/i18n`, which allows for easy translation of text on the website.
The library is built and maintained by `@tobio0310`, and has in-built typescript support to enforce type safety.

Please read the following sections on how to add new translations, including new languages / locales.

> [!NOTE]
> The in-built language selector is only enabled when more than 1 language is enabled.

## New Locale

To add a new locale, that is not already available for translation, you should follow these steps;

1. Create a file containing the translations, i.e. `da.ts`, `fr.tsx`, etc.
2. Copy all the text from the default locale's file into the file you made in step 1.
   - As of writing, it is found in `./en/index.tsx` and `./en/sponsors.ts`
3. Change all the texts inside to whatever locale/language you're translating into.
4. In the `./index.ts` file, you import your language file's translation and then put it in the `locales` object.
5. Afterwards you go in and change the `vite.config.ts` in root directory, to the languages array in the
   `Sitemap` vite plugin's `i18n` setting.

## Adding new keys

To add new keys, they must simply be in the default locale, as a valid json walk.
All leaves must be of `LocaleLeaf` type, and any intermediary node must NOT be of said type.

## How it works

### Getting text

At any point where you need to get some text from i18n, you must do the following;

1. Make sure to have the following import at the top of the file.

```ts
import { useCustomPageContext } from "@/index";
```

2. Then to get text at key `KEY`, do the following

```tsx
const { $t } = useCustomPageContext();
const text = $t(KEY);
```

### Page Context

The file `pages/+onCreatePageContext.shared.ts` handles setting up and making `$t` available to the page context.

It runs on both server and client, so we have access to it during pre-rendering and client hydration.
Should any issues with "$t is undefined" appear, make sure that file still works as expected.

### Routing

The file `pages/+onBeforeRoute.ts` handles the actual locale routing, that ensures that locales are routed to the correct URL and page, and setting the page context's locale value.

We use prefix_expect_default routing, which means that urls for pages end up like this;

- `/schedule` -> schedule in default locale
- `/en/schedule` -> schedule in english locale
- ...

> [!IMPORTANT]
> This happens automatically based on how locales are setup, so it does NOT need to be changed on new locales.

### Pre-rendering

The file `pages/+onPrerenderStart.ts` handles creating the correct page contexts for all pages in all available locales.

> [!IMPORTANT]
> This happens automatically based on how locales are setup, so it does NOT need to be changed on new locales.
