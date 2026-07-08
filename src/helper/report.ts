const report = require("multiple-cucumber-html-reporter");
report.generate({
  jsonDir: "reports",            
  reportPath: "report",
  reportName: "Playwright cucumber assessment Report",
  pageTitle: "Playwright Cucumber Report",
  displayDuration: true,
  openReportInBrowser: true,
  metadata: {
    browser: {
      name: "chrome",
      version: "latest"
    },
    device: "Haritha - Machine",
    platform: {
      name: "Windows",
      version: "12"
    }
  },

  customData: {
    title: "Test Information",
    data: [
      {
        label: "Project",
        value: "Demowebshop Cucumber"
      },
      {
        label: "Executed On",
        value: new Date().toLocaleString()
      }
    ]
  }
});