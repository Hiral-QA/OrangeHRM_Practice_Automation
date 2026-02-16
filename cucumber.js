module.exports = {
  default: {
    retry: 0,
    requireModule: ['ts-node/register'],
    require: ['src/steps/**/*.ts', 'src/support/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: [
      'progress',
      'json:reports/json/cucumber-report.json'
      //'json:reports/cucumber-report.json'
    ],
    //publishQuiet: true,
    timeout: 15 * 1000 // 100 seconds
  }
};
