/*
  PEJA COMPUTERS: this is the only file you edit to change contacts or the showcase.
  Save it and refresh the page. Nothing needs to be rebuilt.

  For each slide:
    name:    short name on the small button under the big picture [Albanian, English]
    title:   the big headline   [Albanian, English]
    text:    one short sentence [Albanian, English]
    want:    how the category reads in the message a visitor sends you [Albanian, English]
    color:   navy | blue | light | yellow
    photos:  1, 2 or 3 pictures from assets/photos. With 3, the first one is the large one.
             After the file name you may say which part stays visible: "50% 70%" = centre, lower.
    thumb:   the picture on the small button
*/
window.PEJA = {
  phones: ["+38349556991", "+38348205252"],
  instagramChat: "https://ig.me/m/pejacomputers",

  showcase: [
    { name: ["Gaming", "Gaming"], color: "navy",
      title: ["Për lojë pa ngecje.", "Play without the lag."],
      text: ["PC, laptopë dhe monitorë për gaming.", "Gaming PCs, laptops and monitors."],
      want: ["diçka për gaming", "something for gaming"],
      photos: [["gaming-i9.webp", "72% 50%"], ["bundle.webp", "50% 38%"], ["loq.webp", "50% 34%"]],
      thumb: ["gaming-i9.webp", "60% 42%"] },

    { name: ["Laptopë", "Laptops"], color: "blue",
      title: ["Laptopë për punë e shkollë.", "Laptops for work and school."],
      text: ["Dell, HP dhe Lenovo, të gatshëm për përdorim.", "Dell, HP and Lenovo, ready to use."],
      want: ["një laptop", "a laptop"],
      photos: [["dell-pro-16.webp", "50% 62%"], ["x360.webp", "50% 62%"], ["latitude.webp", "50% 42%"]],
      thumb: ["thinkbook.webp", "60% 30%"] },

    { name: ["Apple", "Apple"], color: "light",
      title: ["MacBook, Air ose Pro.", "MacBook, Air or Pro."],
      text: ["Të lehtë për rrugë, të fortë për punë.", "Light on the road, strong at work."],
      want: ["një MacBook", "a MacBook"],
      photos: [["macbook-pro.webp", "62% 50%"], ["macbook-air.webp", "50% 60%"]],
      thumb: ["macbook-air.webp", "50% 34%"] },

    { name: ["Pajisje", "Accessories"], color: "yellow",
      title: ["Pajisjet që e plotësojnë tavolinën.", "The gear that completes your desk."],
      text: ["Tastiera, monitorë dhe pajisje të tjera.", "Keyboards, monitors and other gear."],
      want: ["pajisje për kompjuter", "computer accessories"],
      photos: [["logitech.webp", "50% 58%"]],
      thumb: ["logitech.webp", "60% 55%"] }
  ]
};
