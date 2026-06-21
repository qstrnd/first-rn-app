# Challenges

---

## 2026-06-21 — Native Banner module not rendering

## Goal

Wire a local Expo native module (Swift on iOS) so that its view renders correctly in a React Native app built with `expo run:ios`.

1. Create `modules/my-module/package.json` so npm recognises it as a package, and add `"my-module": "file:./modules/my-module"` to the root `package.json` dependencies, then run `npm install` to symlink it into `node_modules`. Without this, Expo's autolinking script never scans the module.
2. Place the podspec at `modules/my-module/ios/MyModule.podspec` with `s.name = 'MyModule'`. Expo autolinking looks for `<podspecDir>/<podName>.podspec` where both values are derived from the `ios/` subdirectory — a root-level podspec with a different name is ignored by the Expo runtime registration even though the RN community linker picks it up.
3. Set the iOS deployment target in the podspec to match the Podfile (`s.platform = :ios, '15.1'`). Expo's Ruby autolinking calls `platform.supports?(available_platform)` for each pod; if the podspec minimum (e.g. `16.4`) is higher than the Podfile target (`15.1`), the check fails silently and the module is excluded from the generated `ExpoModulesProvider.swift` — the file that tells the Expo runtime which native classes to instantiate.
