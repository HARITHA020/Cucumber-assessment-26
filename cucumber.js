module.exports = {
  default: {
    requireModule: [
      "ts-node/register"
    ],

    require: [
      "src/world/**/*.ts",
      "src/hooks/**/*.ts",
      "src/test/steps/**/*.ts"
    ],

    paths: [
      "src/test/features/**/*.feature"
    ],

    formatOptions: {
      snippetInterface: "async-await"
    },

    publishQuiet: true,
    dryRun: false,

    format: [
      "progress-bar",
      "snippets",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-reports.html",
      "rerun:@rerun.txt"
    ]
  }
};