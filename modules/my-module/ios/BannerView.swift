import ExpoModulesCore
import UIKit

class BannerView: ExpoView {

  private let gradientLayer = CAGradientLayer()
  private let shadowLayer = CAShapeLayer()
  private let birdLayer = CAShapeLayer()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    backgroundColor = .clear

    // Swift logo gradient: yellow-orange top-left → red-orange bottom-right
    gradientLayer.colors = [
      UIColor(red: 0.97, green: 0.64, blue: 0.13, alpha: 1).cgColor,
      UIColor(red: 0.94, green: 0.24, blue: 0.04, alpha: 1).cgColor,
    ]
    gradientLayer.startPoint = CGPoint(x: 0.1, y: 0.0)
    gradientLayer.endPoint = CGPoint(x: 0.9, y: 1.0)
    gradientLayer.masksToBounds = true
    layer.addSublayer(gradientLayer)

    // Shadow behind the bird, clipped to gradient's rounded rect
    shadowLayer.fillColor = UIColor(white: 0, alpha: 0.35).cgColor
    gradientLayer.addSublayer(shadowLayer)

    birdLayer.fillColor = UIColor.white.cgColor
    gradientLayer.addSublayer(birdLayer)
  }

  override func layoutSubviews() {
    super.layoutSubviews()

    let side = min(bounds.width, bounds.height)
    let rect = CGRect(
      x: (bounds.width - side) / 2,
      y: (bounds.height - side) / 2,
      width: side, height: side
    )
    gradientLayer.frame = rect
    gradientLayer.cornerRadius = side * 0.22

    // Work in gradientLayer's local coordinate space
    let local = CGRect(x: 0, y: 0, width: side, height: side)
    let birdPath = swiftBirdPath(in: local)

    birdLayer.frame = local
    birdLayer.path = birdPath.cgPath

    // Shadow: same path shifted slightly down-right
    var tx = CGAffineTransform(translationX: side * 0.04, y: side * 0.07)
    shadowLayer.frame = local
    shadowLayer.path = birdPath.cgPath.copy(using: &tx)
  }

  private func swiftBirdPath(in rect: CGRect) -> UIBezierPath {
    let path = UIBezierPath()
    let w = rect.width, h = rect.height
    let ox = rect.minX, oy = rect.minY

    func pt(_ px: CGFloat, _ py: CGFloat) -> CGPoint {
      CGPoint(x: ox + w * px, y: oy + h * py)
    }

    // Coordinates derived from the official Swift logo SVG (swift.org),
    // path normalized to [0,1] from its 59.391×59.391 viewBox.
    path.move(to: pt(0.792376, 0.617265))
    path.addLine(to: pt(0.792309, 0.617198))
    path.addCurve(to: pt(0.795525, 0.605833),
      controlPoint1: pt(0.79342, 0.613426), controlPoint2: pt(0.794565, 0.609688))
    path.addCurve(to: pt(0.564328, 0.142025),
      controlPoint1: pt(0.837029, 0.440471), controlPoint2: pt(0.735751, 0.24497))
    path.addCurve(to: pt(0.643145, 0.475072),
      controlPoint1: pt(0.63944, 0.243858), controlPoint2: pt(0.672661, 0.367211))
    path.addCurve(to: pt(0.63385, 0.502904),
      controlPoint1: pt(0.640518, 0.484686), controlPoint2: pt(0.637352, 0.49393))
    path.addCurve(to: pt(0.618865, 0.494031),
      controlPoint1: pt(0.630062, 0.500413), controlPoint2: pt(0.625263, 0.497584))
    path.addCurve(to: pt(0.263542, 0.202539),
      controlPoint1: pt(0.618865, 0.494031), controlPoint2: pt(0.448351, 0.388763))
    path.addCurve(to: pt(0.479433, 0.474297),
      controlPoint1: pt(0.258692, 0.197656), controlPoint2: pt(0.362075, 0.350322))
    path.addCurve(to: pt(0.172535, 0.241905),
      controlPoint1: pt(0.424138, 0.443266), controlPoint2: pt(0.270075, 0.331178))
    path.addCurve(to: pt(0.214443, 0.299658),
      controlPoint1: pt(0.184523, 0.261892), controlPoint2: pt(0.198767, 0.281137))
    path.addCurve(to: pt(0.529373, 0.628277),
      controlPoint1: pt(0.295887, 0.402957), controlPoint2: pt(0.402115, 0.530383))
    path.addCurve(to: pt(0.187823, 0.628328),
      controlPoint1: pt(0.439966, 0.682999), controlPoint2: pt(0.313617, 0.687242))
    path.addCurve(to: pt(0.100386, 0.576165),
      controlPoint1: pt(0.157029, 0.613865), controlPoint2: pt(0.127741, 0.596392))
    path.addCurve(to: pt(0.335438, 0.77771),
      controlPoint1: pt(0.153626, 0.661329), controlPoint2: pt(0.235642, 0.734825))
    path.addCurve(to: pt(0.661009, 0.778552),
      controlPoint1: pt(0.45448, 0.82888), controlPoint2: pt(0.572848, 0.825411))
    path.addLine(to: pt(0.660942, 0.77867))
    path.addCurve(to: pt(0.662289, 0.777879),
      controlPoint1: pt(0.661346, 0.778401), controlPoint2: pt(0.661868, 0.778131))
    path.addCurve(to: pt(0.672998, 0.771851),
      controlPoint1: pt(0.665892, 0.775926), controlPoint2: pt(0.669495, 0.773939))
    path.addCurve(to: pt(0.843933, 0.814938),
      controlPoint1: pt(0.715361, 0.749861), controlPoint2: pt(0.799027, 0.727568))
    path.addCurve(to: pt(0.792393, 0.617265),
      controlPoint1: pt(0.854944, 0.836322), controlPoint2: pt(0.878298, 0.723005))
    path.close()
    return path
  }
}
