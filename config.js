/* ==========================================================
   APNA DATA YAHAN BADLO. Baaki files chhedne ki zaroorat nahi.
   ========================================================== */
window.SITE = {
  brand: "YOURBRAND",
  colors: { ink: "#17261f", bg: "#f4f1fa", primary: "#5b2a86", accent: "#c8f04b", drink: "#e0457b" },
  hero: {
    kicker: "Naya drink",
    title: "Har sip mein taazgi",
    text: "Yahan apne product ki ek-do line likho. Ye placeholder text hai.",
    button: "Aur jaano"
  },
  // Apna flat label design: "images/label.png" (approx 2048x1024). Khali = auto label.
  labelImage: "",
  marquee: ["Fresh", "Natural", "Tasty", "Made for you"],
  about: {
    title: "Humari kahani",
    text: "Apne brand ke baare mein yahan likho: kab shuru hua, kya alag hai, aur kiske liye bana hai."
  },
  ingredients: {
    title: "Andar kya hai",
    items: [
      { name: "Ingredient 1", note: "Iska kaam yahan likho", level: 90 },
      { name: "Ingredient 2", note: "Iska kaam yahan likho", level: 65 },
      { name: "Ingredient 3", note: "Iska kaam yahan likho", level: 45 }
    ]
  },
  features: [
    { title: "Khaasiyat 1", text: "Short detail yahan." },
    { title: "Khaasiyat 2", text: "Short detail yahan." },
    { title: "Khaasiyat 3", text: "Short detail yahan." },
    { title: "Khaasiyat 4", text: "Short detail yahan." }
  ],
  orbit: { title: "Ek bottle, kai mood" },
  // Scroll karne par side mein chalne wale cards.
  // image: "images/flavour1.jpg" (16:10, approx 1200x750). Khali = auto design.
  // link: khali ho to card dabane par popup khulta hai.
  work: {
    kicker: "Humare products: scroll karte rahein",
    title: "Naye", accent: "Flavours",
    allLabel: "Sabhi dekhein",
    items: [
      { tag: "Fruit",   title: "Flavour One",   text: "Is flavour ke baare mein yahan likho.", color: "#e0457b", image: "", link: "" },
      { tag: "Citrus",  title: "Flavour Two",   text: "Is flavour ke baare mein yahan likho.", color: "#f08a24", image: "", link: "" },
      { tag: "Herbal",  title: "Flavour Three", text: "Is flavour ke baare mein yahan likho.", color: "#2f9e6e", image: "", link: "" },
      { tag: "Berry",   title: "Flavour Four",  text: "Is flavour ke baare mein yahan likho.", color: "#7b4fd6", image: "", link: "" },
      { tag: "Spiced",  title: "Flavour Five",  text: "Is flavour ke baare mein yahan likho.", color: "#c2452d", image: "", link: "" },
      { tag: "Cooler",  title: "Flavour Six",   text: "Is flavour ke baare mein yahan likho.", color: "#1f8fc4", image: "", link: "" }
    ]
  },
  // Scroll par dots ka shape badalne wala section (5 steps: gola, ring, cube, spring, lehar)
  steps: {
    kicker: "Kaise banta hai: scroll karein",
    items: [
      { title: "Chunna", text: "Ingredients kahan se aur kaise chunte ho, yahan likho." },
      { title: "Recipe", text: "Recipe kaise tay hoti hai, yahan likho." },
      { title: "Banana", text: "Product kaise banta hai, yahan likho." },
      { title: "Jaanch", text: "Quality kaise check karte ho, yahan likho." },
      { title: "Delivery", text: "Customer tak kaise pahunchta hai, yahan likho." }
    ]
  },
  // Beech wala card slider. visual: "scan", "bars", "pair", "mix", "lens", "letters", "drops", "count"
  // NOTE: numbers aur words sample hain. Sirf wahi daalo jo aapke product ke liye sach ho.
  inside: {
    title: "", accent: "YOURBRAND", after: "mein kya khaas hai",
    items: [
      { visual: "scan",    value: 24,  title: "Quality checks",   text: "Har batch mein kya check hota hai, yahan likho.", tag: "Sample" },
      { visual: "bars",    value: 12,  title: "Ingredients",      text: "Kaun kaun si cheezein chunte ho, yahan likho.",  tag: "Sample" },
      { visual: "pair",    words: ["Thanda", "Garam"],            title: "Do tarike", text: "Kaise piya ja sakta hai, yahan likho.", tag: "Sample" },
      { visual: "mix",     value: "70%", title: "Recipe mix",     text: "Sabse zyada kya hai, yahan likho.",              tag: "Sample" },
      { visual: "lens",    value: "Bareeki", title: "Dhyan se",   text: "Kis baat par sabse zyada dhyan dete ho.",        tag: "Sample" },
      { visual: "letters", words: ["TAZA", "ASLI", "SWAAD"],      title: "Humara vaada", text: "Apne brand ka vaada yahan likho.", tag: "Sample" },
      { visual: "drops",   words: ["Pehle", "Ab"],                title: "Kya badla", text: "Aapka product kya alag karta hai.",    tag: "Sample" },
      { visual: "count",   value: 100, title: "Ek number",        text: "Koi khaas sachcha number yahan dikhao.",         tag: "Sample" }
    ]
  },
  faq: [
    { q: "Ye product kya hai?", a: "Ye ek ready-to-drink beverage hai. (Sample jawab)" },
    { q: "Iska taste kaisa hai?", a: "Taazgi bhara aur halka meetha. (Sample jawab)" },
    { q: "Kab piyein?", a: "Kaam ke break mein, safar mein ya khaane ke saath. (Sample jawab)" },
    { q: "Kahan milega?", a: "Order button se ya hume email karke. (Sample jawab)" }
  ],
  // NOTE: ye sirf sample cards hain. Live karne se pehle asli customers ke reviews daalo,
  // aur har asli review mein  sample: false  kar do (ya reviews: [] se section hata do).
  reviews: {
    title: "Customers kya kehte hain",
    items: [
      { sample: true, stars: 5, name: "Customer ka naam", text: "Yahan apne asli customer ka review likho: taste kaisa laga." },
      { sample: true, stars: 5, name: "Customer ka naam", text: "Yahan doosra asli review: kab aur kaise piya." },
      { sample: true, stars: 5, name: "Customer ka naam", text: "Yahan teesra asli review: sabse acchi baat kya lagi." }
    ]
  },
  cta: { title: "Try karne ko ready?", button: "Order karein", link: "", soon: "Jald aa raha hai!" },
  contact: "hello@example.com"
};
