function config(config) {
  config.set({
    frameworks: getFrameworksConfig(),
    files: getFilesConfig(),
    preprocessors: getPreprocessorsConfig(),
    webpack: webpackConfig,
    webpackMiddleware: {
      stats: {
        assets: false,
        chunks: false,
        hash: false,
        timings: false,
        version: false,
      },
    },

    // We are limited in the number of parallel VMs in SauceLabs (5)
    // and Karma don't know how to limit parallel browser instances
    // so waiting time must be insanely high.
    browserNoActivityTimeout: process.env.TEST_CROSS_BROWSER
      ? 60 * 60 * 1000 /* 1 hour */
      : 10 * 1000 /* 10 sec */,
    captureTimeout: process.env.TEST_CROSS_BROWSER
      ? 120 * 1000 /* 2 min */
      : 60 * 1000 /* 1 min */,

    sauceLabs: {
      startConnect: false,
      tunnelIdentifier: process.env.GITHUB_RUN_ID,
      recordScreenshots: false,
      public: 'public',
    },

    coveageIstanbulReporter: {
      reports: ['html', 'lcovonly'],
      fixWebpackSourcePaths: true,
    },

    mochaReporter: {
      output: 'minimal',
    },

    plugins: (process.env.COVERAGE_REPORT
      ? ['karma-coverage', 'karma-coverage-istanbul-reporter']
      : []
    ).concat([
      'karma-mocha',
      'karma-mocha-reporter',
      'karma-phantomjs-launcher',
      'karma-chrome-launcher',
      // TODO: Make it work
      // 'karma-sauce-launcher',
      'karma-sourcemap-loader',
      'karma-webpack',
      'karma-benchmark',
      'karma-benchmark-reporter',
      { 'reporter:count': ['type', countReporter] },
      { 'reporter:benchmark-json': ['type', benchmarkJSONReporter] },
    ]),

    customLaunchers: process.env.TEST_CROSS_BROWSER
      ? sauceLabsLaunchers
      : process.env.CI
      ? ciLaunchers
      : localLaunchers,
    browsers: getBrowsersConfig(),
    reporters: getReportersConfig(),
  })
}
