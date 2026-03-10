const { transformSync } = require("@swc/core");

module.exports = {
  process(src, filename) {
    const { code } = transformSync(src, {
      filename,
      jsc: {
        parser: {
          syntax: "ecmascript",
          jsx: true,
        },
        transform: {
          react: {
            runtime: "automatic",
          },
        },
      },
      module: {
        type: "commonjs",
      },
    });

    return { code };
  },
};
