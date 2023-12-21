const CracoAlias = require("craco-alias");
const CracoLess = require("craco-less");

module.exports = {
  plugins: [
    {plugin: CracoLess},
    {
      plugin: CracoAlias,
      options: {
        source: "tsconfig",
        baseUrl: "./src",
        tsConfigPath: "./tsconfig.paths.json",
      },
    }
  ]
}