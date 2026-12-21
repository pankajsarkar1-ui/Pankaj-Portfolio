/** Positions more than one scene needs, so the coin can travel between them. */
export const layout = (tall: boolean) => {
  const W = tall ? 1080 : 1920;
  const H = tall ? 1350 : 1080;
  const cx = W / 2;
  const ground = tall ? 840 : 690;
  const s = tall ? 0.86 : 1.3;
  const card = tall ? { x: 540, y: 600, w: 920 } : { x: 960, y: 450, w: 860 };
  const jar = tall ? { x: 800, base: 900, w: 260, h: 310 } : { x: 1250, base: 740, w: 270, h: 320 };
  return {
    W, H, cx, ground,
    street: { s, x: tall ? [150, 400, 680, 930] : [330, 750, 1170, 1590], dots: ground - 215 * s - (tall ? 44 : 56), week: tall ? 300 : 150 },
    /** One shop and the truck, with the question between them. */
    duo: { shop: tall ? 240 : 520, truck: tall ? 820 : 1400, s: tall ? 1.05 : 1.3 },
    loop: { x: cx, y: tall ? 500 : 420, r: tall ? 130 : 150, coin: tall ? 200 : 230 },
    phone: tall ? { x: 290, top: 210, w: 380, h: 720 } : { x: 690, top: 130, w: 360, h: 660 },
    jar,
    /** The coin beside the jar's count. */
    jarCoin: { x: jar.x - 74, y: jar.base - jar.h - 70, size: 62 },
    card,
    /** The coin on the checkout card's coins row. */
    cardCoin: { x: card.x - card.w / 2 + 78, y: card.y + 30, size: 58 },
    hexagon: { x: cx, y: tall ? 560 : 440, r: tall ? 230 : 240 },
    end: { x: cx, y: tall ? 500 : 370, size: 300 },
  };
};
