import configTailwindcss from "@dreamsicle.io/stylelint-config-tailwindcss/dist/stylelint.config.mjs";

/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard"],
  languageOptions: {
    ...configTailwindcss.languageOptions,
    syntax: {
      ...configTailwindcss.languageOptions.syntax,
      types: {
        ...configTailwindcss.languageOptions.syntax.types,
      },
      properties: {
        ...configTailwindcss.languageOptions.syntax.properties,
      },
      atRules: {
        ...configTailwindcss.languageOptions.syntax.atRules,
        /**
         * @see https://tailwindcss.com/docs/functions-and-directives#plugin-directive
         */
        plugin: {
          prelude: "<string>",
        },
      },
    },
  },
  rules: {
    ...configTailwindcss.rules,
  },
  ignoreFiles: ["dist/**"],
};
