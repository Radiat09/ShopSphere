module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
    ecmaFeatures: { jsx: true },
    project: [
      "./tsconfig.json",
      "./apps/web/tsconfig.json",
      "./apps/api/tsconfig.json",
      "./packages/shared/tsconfig.json",
    ],
  },
  env: {
    node: true,
    es2022: true,
  },
  ignorePatterns: ["node_modules/", "dist/", ".next/", "build/", "coverage/", "turbo/"],
  overrides: [
    {
      files: ["*.ts", "*.tsx"],
      plugins: ["@typescript-eslint"],
      extends: ["plugin:@typescript-eslint/recommended"],
      rules: {
        "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
        "@typescript-eslint/no-explicit-any": "warn",
      },
    },
    {
      files: ["*.{js,jsx,mjs,cjs}"],
      env: {
        node: true,
        es2022: true,
      },
    },
  ],
};