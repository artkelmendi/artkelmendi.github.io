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
      title: ["Gaming PC dhe laptopë", "Gaming PCs and laptops"],
      text: ["Kompjuterë, laptopë dhe monitorë për lojëra.", "Computers, laptops and monitors for games."],
      want: ["diçka për gaming", "something for gaming"],
      photos: [["gaming-i9.webp", "72% 50%"], ["bundle.webp", "50% 38%"], ["loq.webp", "50% 34%"]],
      thumb: ["gaming-i9.webp", "60% 42%"] },

    { name: ["Laptopë", "Laptops"], color: "blue",
      title: ["Laptopë për punë dhe shkollë", "Laptops for work and school"],
      text: ["Modele nga Dell, HP dhe Lenovo.", "Models from Dell, HP and Lenovo."],
      want: ["një laptop", "a laptop"],
      photos: [["dell-pro-16.webp", "50% 62%"], ["x360.webp", "50% 62%"], ["latitude.webp", "50% 42%"]],
      thumb: ["thinkbook.webp", "60% 30%"] },

    { name: ["Apple", "Apple"], color: "light",
      title: ["MacBook Air dhe Pro", "MacBook Air and Pro"],
      text: ["Për punë, studime dhe përdorim të përditshëm.", "For work, studies and everyday use."],
      want: ["një MacBook", "a MacBook"],
      photos: [["macbook-pro.webp", "62% 50%"], ["macbook-air.webp", "50% 60%"]],
      thumb: ["macbook-air.webp", "50% 34%"] },

    { name: ["Pajisje", "Accessories"], color: "yellow",
      title: ["Tastiera, monitorë dhe pajisje", "Keyboards, monitors and accessories"],
      text: ["Na shkruaj çka të duhet.", "Tell us what you need."],
      want: ["pajisje për kompjuter", "computer accessories"],
      photos: [["logitech.webp", "50% 58%"]],
      thumb: ["logitech.webp", "60% 55%"] }
  ]
};
