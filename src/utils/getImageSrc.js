// Finds the src of a fruit image with it's slug
function getImageSrc(slug) {
  let path = "";
  if (slug === "kiwi") {
    path = "images/kiwi-fruit.png";
  } else if (slug === "pumpkin") {
    path = "images/jack-o-lantern.png";
  } else {
    path = `images/${slug}.png`;
  }

  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path}`;
}

// Example:
// getImageSrc("Red Pepper")
// Output: '/images/red-pepper.png'

export default getImageSrc;
