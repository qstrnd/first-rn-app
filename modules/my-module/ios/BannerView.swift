import ExpoModulesCore
import UIKit

class BannerView: ExpoView {

  private let gradientLayer = CAGradientLayer()
  private let birdLayer = CAShapeLayer()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    backgroundColor = .clear

    // Orange-to-red gradient background
    gradientLayer.colors = [
      UIColor(red: 0.98, green: 0.44, blue: 0.02, alpha: 1).cgColor,
      UIColor(red: 0.92, green: 0.07, blue: 0.07, alpha: 1).cgColor,
    ]
    gradientLayer.startPoint = CGPoint(x: 0.2, y: 0)
    gradientLayer.endPoint = CGPoint(x: 0.8, y: 1)
    layer.addSublayer(gradientLayer)

    // White Swift bird shape
    birdLayer.fillColor = UIColor.white.cgColor
    birdLayer.strokeColor = UIColor.clear.cgColor
    layer.addSublayer(birdLayer)
  }

  override func layoutSubviews() {
    super.layoutSubviews()

    let side = min(bounds.width, bounds.height)
    let square = CGRect(
      x: (bounds.width - side) / 2,
      y: (bounds.height - side) / 2,
      width: side,
      height: side
    )

    gradientLayer.frame = square
    gradientLayer.cornerRadius = side * 0.22

    birdLayer.frame = bounds
    birdLayer.path = swiftBirdPath(in: square).cgPath
  }

  // Approximation of the Swift programming language logo bird.
  private func swiftBirdPath(in rect: CGRect) -> UIBezierPath {
    let path = UIBezierPath()
    let w = rect.width
    let h = rect.height
    let ox = rect.minX
    let oy = rect.minY

    func pt(_ px: CGFloat, _ py: CGFloat) -> CGPoint {
      CGPoint(x: ox + w * px, y: oy + h * py)
    }

    // Wing tip (upper right) → sweep left across the top
    path.move(to: pt(0.76, 0.14))
    path.addCurve(
      to: pt(0.18, 0.43),
      controlPoint1: pt(0.92, 0.16),
      controlPoint2: pt(0.50, 0.20)
    )
    // Down the left side toward the tail
    path.addCurve(
      to: pt(0.13, 0.72),
      controlPoint1: pt(0.05, 0.54),
      controlPoint2: pt(0.07, 0.72)
    )
    // Tail curves right
    path.addCurve(
      to: pt(0.40, 0.61),
      controlPoint1: pt(0.21, 0.74),
      controlPoint2: pt(0.31, 0.72)
    )
    // Lower body sweeps to the right
    path.addCurve(
      to: pt(0.68, 0.83),
      controlPoint1: pt(0.50, 0.47),
      controlPoint2: pt(0.62, 0.75)
    )
    // Up the right side
    path.addCurve(
      to: pt(0.85, 0.61),
      controlPoint1: pt(0.82, 0.89),
      controlPoint2: pt(0.90, 0.76)
    )
    // Back through center
    path.addCurve(
      to: pt(0.52, 0.48),
      controlPoint1: pt(0.80, 0.50),
      controlPoint2: pt(0.66, 0.48)
    )
    // Return to wing tip
    path.addCurve(
      to: pt(0.76, 0.14),
      controlPoint1: pt(0.76, 0.34),
      controlPoint2: pt(0.88, 0.18)
    )
    path.close()
    return path
  }
}
