// Explicitly declare the Android (and iOS) native project so the CLI's
// autolinking doesn't have to auto-detect them. Auto-detection was returning
// `project.android: undefined` (so `generateAutolinkingPackageList` failed with
// "Could not find project.android.packageName"); pinning sourceDir + packageName
// makes it deterministic.
module.exports = {
  project: {
    ios: {
      sourceDir: 'ios',
    },
    android: {
      sourceDir: 'android',
      packageName: 'com.amitysampleapp',
    },
  },
};
