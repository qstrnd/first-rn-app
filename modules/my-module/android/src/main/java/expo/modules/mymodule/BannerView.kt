package expo.modules.mymodule

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.view.View
import android.view.ViewGroup.LayoutParams
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.views.ExpoView

class BannerView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  init {
    addView(
      AndroidLogoView(context),
      LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
    )
  }
}

// Draws the Android robot logo using Canvas primitives.
private class AndroidLogoView(context: Context) : View(context) {

  private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
  private val green = Color.parseColor("#3DDC84")

  override fun onDraw(canvas: Canvas) {
    super.onDraw(canvas)

    val size = minOf(width, height).toFloat()
    val ox = (width - size) / 2f
    val oy = (height - size) / 2f

    fun x(px: Float) = ox + size * px
    fun y(py: Float) = oy + size * py

    paint.style = Paint.Style.FILL

    // Head: upper semi-circle + rectangular fill
    paint.color = green
    val headRect = RectF(x(0.18f), y(0.20f), x(0.82f), y(0.58f))
    val headMidY = (headRect.top + headRect.bottom) / 2f
    canvas.drawArc(headRect, 180f, 180f, false, paint)
    canvas.drawRect(headRect.left, headMidY, headRect.right, headRect.bottom, paint)

    // Eyes
    paint.color = Color.WHITE
    canvas.drawCircle(x(0.36f), y(0.37f), size * 0.057f, paint)
    canvas.drawCircle(x(0.64f), y(0.37f), size * 0.057f, paint)

    // Antennae
    paint.color = green
    paint.style = Paint.Style.STROKE
    paint.strokeWidth = size * 0.046f
    paint.strokeCap = Paint.Cap.ROUND
    canvas.drawLine(x(0.36f), y(0.22f), x(0.24f), y(0.07f), paint)
    canvas.drawLine(x(0.64f), y(0.22f), x(0.76f), y(0.07f), paint)
    paint.style = Paint.Style.FILL

    // Body
    canvas.drawRoundRect(RectF(x(0.14f), y(0.56f), x(0.86f), y(0.86f)),
      size * 0.07f, size * 0.07f, paint)

    // Arms
    canvas.drawRoundRect(RectF(x(0.02f), y(0.56f), x(0.14f), y(0.80f)),
      size * 0.055f, size * 0.055f, paint)
    canvas.drawRoundRect(RectF(x(0.86f), y(0.56f), x(0.98f), y(0.80f)),
      size * 0.055f, size * 0.055f, paint)

    // Legs
    canvas.drawRoundRect(RectF(x(0.27f), y(0.84f), x(0.44f), y(0.98f)),
      size * 0.045f, size * 0.045f, paint)
    canvas.drawRoundRect(RectF(x(0.56f), y(0.84f), x(0.73f), y(0.98f)),
      size * 0.045f, size * 0.045f, paint)
  }
}
