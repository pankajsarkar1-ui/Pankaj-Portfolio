/** Positions more than one scene needs, so an object can travel between them. */
export const layout = (tall: boolean) => {
  const W = tall ? 1080 : 1920;
  const H = tall ? 1350 : 1080;
  const cx = W / 2;
  const phones = { w: 320, h: 560, top: tall ? 300 : 200, x: tall ? [290, 790] : [640, 1280] };
  const wallet = { unit: tall ? 24 : 22, base: tall ? 950 : 770, w: tall ? 300 : 340, left: tall ? 190 : 480, right: tall ? 890 : 1440 };
  const card = tall ? { x: 540, y: 880, width: 900 } : { x: 960, y: 450, width: 780 };
  const k = card.width / 664;
  const cell = tall ? 61 : 74;
  const cols = tall ? 10 : 20;
  return {
    W, H, cx, phones, wallet, card,
    rules: {
      coin: { x: cx, y: 300, size: tall ? 230 : 240 },
      spots: [0, 1, 2].map((i) => (tall ? { x: 200, y: 560 + i * 170 } : { x: 960 + (i - 1) * 500, y: 620 })),
      size: tall ? 128 : 150,
    },
    /** Where the number on the "needed" line sits, for a line that high. */
    needed: (n: number) => ({ x: cx + wallet.w / 2 + (tall ? 92 : 102), y: wallet.base - n * wallet.unit, size: tall ? 42 : 44 }),
    /** Beside "Coins in hand": whose coins they are. */
    purse: tall ? { x: wallet.right, y: wallet.base - 506, size: 56 } : { x: wallet.right - 162, y: wallet.base - 440, size: 62 },
    change: { spots: tall ? [{ x: 540, y: 400 }, { x: 540, y: 800 }] : [{ x: 560, y: 470 }, { x: 1360, y: 470 }], gap: tall ? 190 : 170 },
    /** The coin printed on the checkout card. */
    cardCoin: { x: card.x - card.width / 2 + 57.5 * k, y: card.y - (237 * k) / 2 + 53 * k, size: 66 * k },
    hexagon: { x: cx, y: tall ? 590 : 450, r: 250 },
    grid: { cols, cell, x: cx - ((cols - 1) * cell) / 2, y: tall ? 460 : 470 },
    end: { x: cx, y: tall ? 480 : 360, size: 320 },
  };
};
