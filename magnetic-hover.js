'use strict'
// === Magnetic Hover Config ===
var MAGNETIC_SELECTORS = [
	'.wp-element-button',
	'input[type="submit"]',
	'button[type="submit"]',
	'.magnetic-hover',
	'button.wp-block-button__link'
] // Change selectors as needed
var MAGNETIC_STRENGTH = 150 // px distance for effect radius
var MAGNETIC_FORCE = 0.25 // 0.1-0.5, how much the element moves toward the mouse
var MAGNETIC_SPRING = 0.18 // 0.1-0.4, how quickly the element springs toward the mouse
var BOUNCE_DAMPING = 0.88 // Default bounce damping if not in range
var BOUNCE_DAMPING_MIN = 0.2 // Damping when mouse is very close (less wobble, closer to 1)
var BOUNCE_DAMPING_MAX = 0.8 // Damping when mouse is at the edge (more wobble, lower value)
var RETURN_SPEED = 0.3 // 0.05-0.3, how fast it returns

// === Magnetic Hover Implementation ===
if (
	window.matchMedia &&
	window.matchMedia('(hover: hover) and (pointer: fine)').matches
) {
	;(function () {
		var elements = []
		var mouse = { x: 0, y: 0 }
		var ticking = false

		function getOffset(el) {
			var rect = el.getBoundingClientRect()
			return {
				left: rect.left + window.scrollX,
				top: rect.top + window.scrollY,
				width: rect.width,
				height: rect.height
			}
		}

		function updateElements() {
			elements = []
			var nodeList = document.querySelectorAll(
				MAGNETIC_SELECTORS.join(',')
			)
			nodeList = Array.prototype.filter.call(nodeList, function (el) {
				return (
					!el.classList.contains('no-magnetic-hover') &&
					!el.closest('.no-magnetic-hover')
				)
			})
			for (var i = 0; i < nodeList.length; i++) {
				var el = nodeList[i]
				el._magnetic = {
					tx: 0,
					ty: 0,
					vx: 0,
					vy: 0, // transform and velocity
					resting: true
				}
				elements.push(el)
			}
		}

		function onMouseMove(e) {
			mouse.x = e.clientX
			mouse.y = e.clientY
			if (!ticking) {
				requestAnimationFrame(animate)
				ticking = true
			}
		}

		function animate() {
			var anyActive = false
			for (var i = 0; i < elements.length; i++) {
				var el = elements[i]
				var data = el._magnetic
				var offset = getOffset(el)
				var cx = offset.left + offset.width / 2 - window.scrollX
				var cy = offset.top + offset.height / 2 - window.scrollY

				var dx = mouse.x - cx
				var dy = mouse.y - cy
				var ellipse = getEllipticalEdge(
					dx,
					dy,
					offset.width,
					offset.height,
					MAGNETIC_STRENGTH
				)
				var distNorm = ellipse.distNorm
				var dist = ellipse.dist
				// Returns { distNorm, dist, effectiveStrengthX, effectiveStrengthY }
				function getEllipticalEdge(dx, dy, width, height, strength) {
					var effectiveStrengthX = strength + width / 2
					var effectiveStrengthY = strength + height / 2
					var normDx = dx / effectiveStrengthX
					var normDy = dy / effectiveStrengthY
					var distNorm = Math.sqrt(normDx * normDx + normDy * normDy)
					var dist = Math.sqrt(dx * dx + dy * dy)
					return {
						distNorm: distNorm,
						dist: dist,
						effectiveStrengthX: effectiveStrengthX,
						effectiveStrengthY: effectiveStrengthY
					}
				}

				if (distNorm < 1) {
					// Magnetic pull
					// Use a smoother curve for strength (ease in)
					var norm = Math.max(0, 1 - distNorm)
					var strength = Math.pow(norm, 2) * MAGNETIC_FORCE
					var tx = dx * strength
					var ty = dy * strength
					// Spring toward mouse, lower spring constant for smoother movement
					data.vx += (tx - data.tx) * MAGNETIC_SPRING
					data.vy += (ty - data.ty) * MAGNETIC_SPRING
					// Damping is higher (less wobble) when mouse is close, lower (more wobble) when far
					var damping =
						BOUNCE_DAMPING_MIN -
						(BOUNCE_DAMPING_MIN - BOUNCE_DAMPING_MAX) * norm
					data.vx *= damping
					data.vy *= damping
					data.resting = false
					anyActive = true
				} else {
					// Spring back to origin
					data.vx += (0 - data.tx) * RETURN_SPEED
					data.vy += (0 - data.ty) * RETURN_SPEED
				}
				// Damping for bounce (when not in range, use default)
				if (distNorm >= 1) {
					data.vx *= BOUNCE_DAMPING
					data.vy *= BOUNCE_DAMPING
				}
				data.tx += data.vx
				data.ty += data.vy

				const positionX = data.tx.toFixed(2)
				const positionY = data.ty.toFixed(2)

				// Apply transform
				el.style.transform =
					'translate(' + positionX + 'px,' + positionY + 'px)'

				// If still moving, keep animating
				if (
					Math.abs(data.vx) > 0.1 ||
					Math.abs(data.vy) > 0.1 ||
					!data.resting
				) {
					anyActive = true
					// Use elliptical edge logic for snap-to-rest
					var snapEllipse = getEllipticalEdge(
						data.tx,
						data.ty,
						offset.width,
						offset.height,
						MAGNETIC_STRENGTH
					)
					if (
						Math.abs(data.tx) < 0.5 &&
						Math.abs(data.ty) < 0.5 &&
						snapEllipse.distNorm >= 1
					) {
						// Snap to rest
						data.tx = 0
						data.ty = 0
						data.vx = 0
						data.vy = 0
						data.resting = true
						el.style.transform = ''
					}
				}
			}
			if (anyActive) {
				requestAnimationFrame(animate)
			} else {
				ticking = false
			}
		}

		// Re-scan elements on DOM changes
		var observer = new MutationObserver(function () {
			updateElements()
		})
		observer.observe(document.body, { childList: true, subtree: true })

		// Initial setup
		updateElements()
		window.addEventListener('mousemove', onMouseMove, false)
		window.addEventListener(
			'scroll',
			function () {
				if (!ticking) {
					requestAnimationFrame(animate)
					ticking = true
				}
			},
			false
		)
	})()
}
