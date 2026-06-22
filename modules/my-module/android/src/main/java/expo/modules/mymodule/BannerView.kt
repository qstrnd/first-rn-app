package expo.modules.mymodule

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Shader
import android.view.View
import android.view.ViewGroup.LayoutParams
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.views.ExpoView

class BannerView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  init {
    addView(
      KotlinLogoView(context),
      LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
    )
  }
}

// Draws the Kotlin logo K using three gradient triangles.
// The K shape is a square minus the right-center notch triangle:
//   notch = (w,0) → (w/2,h/2) → (w,h)
// Remaining shape = top triangle + left triangle + bottom-right triangle.
private class KotlinLogoView(context: Context) : View(context) {
  private val paint = Paint(Paint.ANTI_ALIAS_FLAG)

  override fun onDraw(canvas: Canvas) {
    super.onDraw(canvas)
    val w = width.toFloat()
    val h = height.toFloat()
    val cx = w / 2f
    val cy = h / 2f

    canvas.drawColor(Color.WHITE)

    // Top triangle: (0,0) → (w,0) → (cx,cy) — top arm of K
    // Gradient: Kotlin blue → Kotlin orange, left to right
    paint.shader = LinearGradient(
      0f, 0f, w, 0f,
      Color.parseColor("#1BA3E0"), Color.parseColor("#F4890B"),
      Shader.TileMode.CLAMP
    )
    canvas.drawPath(Path().apply {
      moveTo(0f, 0f); lineTo(w, 0f); lineTo(cx, cy); close()
    }, paint)

    // Left triangle: (0,0) → (cx,cy) → (0,h) — vertical bar of K
    // Gradient: Kotlin blue → Kotlin magenta, top to bottom
    paint.shader = LinearGradient(
      0f, 0f, 0f, h,
      Color.parseColor("#1BA3E0"), Color.parseColor("#C757BC"),
      Shader.TileMode.CLAMP
    )
    canvas.drawPath(Path().apply {
      moveTo(0f, 0f); lineTo(cx, cy); lineTo(0f, h); close()
    }, paint)

    // Bottom-right triangle: (cx,cy) → (w,h) → (0,h) — bottom arm of K
    // Gradient: Kotlin magenta → Kotlin purple, left to right
    paint.shader = LinearGradient(
      0f, h, w, h,
      Color.parseColor("#C757BC"), Color.parseColor("#7B52AE"),
      Shader.TileMode.CLAMP
    )
    canvas.drawPath(Path().apply {
      moveTo(cx, cy); lineTo(w, h); lineTo(0f, h); close()
    }, paint)

    paint.shader = null
  }
}
