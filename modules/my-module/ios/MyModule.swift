import ExpoModulesCore

public class MyModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Banner")

    View(BannerView.self) {}
  }
}
