const bevImages = require.context(
  "./assets/bev",
  false,
  /\.(png|jpe?g|svg|webp)$/,
);
const images = bevImages.keys().map(bevImages);
console.log(images);
