// const reporter = require('cucumber-html-reporter');

// reporter.generate({
//   theme: 'bootstrap',
//   jsonFile: 'reports/cucumber-report.json',
//   output: 'reports/cucumber-report.html',
//   reportSuiteAsScenarios: true,
//   scenarioTimestamp: true
// });

// @ts-ignore
import reporter from 'multiple-cucumber-html-reporter';
import path from 'path';

const reportPath = path.join(process.cwd(), 'reports', 'html');

reporter.generate({
  jsonDir: 'reports/json',
  reportPath: reportPath,
  metadata: {
    browser: {
      name: 'chrome',
      version: 'latest'
    },
    device: 'Local',
    platform: {
      name: process.platform,
      version: 'N/A'
    }
  }
});

const reportUrl = `file://${reportPath}/index.html`;

console.log('\n📊 Cucumber HTML Report Generated');
//console.log('👉 ' + reportUrl + '\n');
console.log(`👉 \u001B]8;;${reportUrl}\u001B\\Open Report\u001B]8;;\u001B\\\n`);
