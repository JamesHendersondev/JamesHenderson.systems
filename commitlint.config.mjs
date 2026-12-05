export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "body-max-line-length": [0, "always", Infinity],
    "scope-enum": [
      2,
      "always",
      [
        "web",
        "api",
        "ui",
        "contracts",
        "db",
        "config",
        "utils",
        "deps",
        "release",
        "e2e",
        "docs",
        "readme",
        "admin",
        "substrate",
        "navigation",
      ],
    ],
  },
};
