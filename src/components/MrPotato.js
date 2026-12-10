import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';

gsap.registerPlugin(Draggable, InertiaPlugin);

export default function MrPotato({ image, container }) {
  const ballRef = useRef(null);
  const propsRef = useRef(null);
  const trackerRef = useRef(null);
  const radiusRef = useRef(0);
  const friction = -0.5;

  useEffect(() => {
    const ball = ballRef.current;
    const boundsEl = container.current;
    if (!ball || !boundsEl) return;

    let draggable = null;
    let bounceRafId = null;
    let unmounted = false;

    const handleLoad = () => {
      if (unmounted || !container.current || !ballRef.current) return;
      const rect = container.current.getBoundingClientRect();
      radiusRef.current = ball.offsetWidth / 2;
      propsRef.current = gsap.getProperty(ball);
      trackerRef.current = InertiaPlugin.track(ball, 'x,y')[0];

      gsap.set(ball, {
        xPercent: -50,
        yPercent: -50,
        x: rect.width / 2,
        y: rect.height / 2,
      });

      draggable = Draggable.create(ball, {
        bounds: container.current,
        inertia: true,
        onPress() {
          gsap.killTweensOf(ball);
          this.update();
        },
        onDragEnd: () => animateBounce(),
      })[0];

      function animateBounce(x = '+=0', y = '+=0', vx = 'auto', vy = 'auto') {
        if (unmounted || !ballRef.current) return;
        gsap.fromTo(
          ball,
          { x, y },
          {
            inertia: { x: vx, y: vy },
            onUpdate: checkBounds,
            overwrite: true,
          }
        );
      }

      function checkBounds() {
        if (unmounted || !container.current || !ballRef.current) {
          gsap.killTweensOf(ball);
          return;
        }
        const get = propsRef.current;
        const tracker = trackerRef.current;
        if (!get || !tracker) return;

        const bounds = container.current.getBoundingClientRect();
        const ballRect = ball.getBoundingClientRect();

        let x = get('x');
        let y = get('y');
        let vx = tracker.get('x');
        let vy = tracker.get('y');
        let newX = x;
        let newY = y;
        let hit = false;

        if (ballRect.right > bounds.right) {
          newX -= ballRect.right - bounds.right;
          vx *= friction;
          hit = true;
        }
        if (ballRect.left < bounds.left) {
          newX += bounds.left - ballRect.left;
          vx *= friction;
          hit = true;
        }
        if (ballRect.bottom > bounds.bottom) {
          newY -= ballRect.bottom - bounds.bottom;
          vy *= friction;
          hit = true;
        }
        if (ballRect.top < bounds.top) {
          newY += bounds.top - ballRect.top;
          vy *= friction;
          hit = true;
        }

        if (hit) {
          if (Math.abs(vx) < 1 && Math.abs(vy) < 1) {
            gsap.killTweensOf(ball);
            return;
          }
          bounceRafId = requestAnimationFrame(() => {
            animateBounce(newX, newY, vx, vy);
          });
        }
      }
    };

    const loadRafId = requestAnimationFrame(handleLoad);

    return () => {
      unmounted = true;
      cancelAnimationFrame(loadRafId);
      if (bounceRafId !== null) cancelAnimationFrame(bounceRafId);
      gsap.killTweensOf(ball);
      if (draggable) draggable.kill();
    };
  }, [container, friction]);
  
  return (
    <img
      ref={ballRef}
      decoding="async"
      src={image}
      alt=""
      className="w-[125px] h-[125px] absolute top-0 left-0 cursor-move z-5"
      style={{ pointerEvents: 'auto' }}
    />
  );
}
