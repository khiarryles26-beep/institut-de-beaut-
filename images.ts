// Real stock photos (Pexels, free license). Replace any URL with the institute's own photos.
const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMAGES = {
  hero: px(3757950, 1600),
  univers: [px(5659018), px(3985338), px(19666188), px(4677849)],
  galerie: [
    px(1797428),
    px(3985331),
    px(19641830),
    px(17280274),
    px(3997384),
    px(7365442),
  ],
};
