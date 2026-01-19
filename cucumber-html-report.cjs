const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "./cypress/cucumberReports",
  reportPath: "cypress/cucumberReports/cucumber-report-html",
  metadata: {
    browser: {
      name: "chrome",
      version: "60",
    },
    device: "Local test Gonza",
    platform: {
      name: "Windows",
      version: "11",
    },
  },
  customData: {
    title: "Test Regression",
    data: [
      { label: "Project", value: "Practice Automation" },
      { label: "Release", value: "10.2.3" },
      { label: "Cycle", value: "B1" },
      { label: "Execution Start Time", value: "Nov 26 2025" },
      { label: "Execution End Time", value: "Nov 30t 2025" },
    ],
  },
});