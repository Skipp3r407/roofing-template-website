/**
 * Roof installation page — demo copy
 */

export const ROOF_INSTALL_META = {
  title: "Roof Installation — Central Florida",
  description:
    "New roof installation in Central Florida from Summit Ridge Roofing (Demo). Shingle, metal, tile, flat, TPO, slate & specialty roofs. Licensed & insured. Free estimates.",
};

export const roofInstallHero = {
  eyebrow: "Roof installation",
  headline: "More Than a Roof — A Partner You Can Count On",
  body:
    "Constantly exposed to the harsh and unpredictable Central Florida weather, your roof needs to be strong and secure to provide you with the protection you deserve. The high winds, heavy rain, and intense heat can put your home to the test, but with a new roof from Summit Ridge Roofing (Demo), you can feel confident knowing your home is protected with quality materials and expert craftsmanship.",
  primaryCta: "Request a Free Estimate Today",
};

export const roofInstallWhyChoose = {
  heading: "Why Homeowners Choose Summit Ridge Roofing (Demo) For New Roof Installations",
  intro:
    "We take pride in installing roofs that not only stand up to the elements but also enhance the look and value of your home. From start to finish, our team is committed to making the process smooth, efficient, and stress-free. Give us a call today to request a free estimate for roof installation in Central Florida!",
  bullets: [
    "Experienced Installation Team",
    "Florida-Ready Materials",
    "Affordable & Transparent Pricing",
    "Responsive Support Across Central Florida",
    "Precise, Code-Compliant Work",
    "Licensed & Insured",
  ],
};

export const roofInstallWeather = {
  heading: "Face the Central Florida Weather with Confidence",
  paragraphs: [
    "Central Florida is home to harsh weather conditions, and it’s easy to feel stressed and overwhelmed when you’re unsure if your roof can handle what’s in the forecast. You deserve to have confidence that your roof will hold up when it matters most, whether that’s a sudden thunderstorm, high winds, or extreme heat.",
    "Summit Ridge Roofing (Demo) helps take the guesswork out of roofing. Our experienced team works with you to choose the right materials and installation approach for your home, climate, and budget so you can feel secure through every season. With a focus on quality, transparency, and customer care, we’re here to make sure your roof is ready for whatever Florida skies may bring.",
  ],
};

export const roofInstallAllTypes = {
  heading: "Professionally Installing All Types of Roofs",
  cta: "Schedule a Free Estimate",
};

export type RoofTypeSection = {
  id: string;
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

export const roofTypeSections: RoofTypeSection[] = [
  {
    id: "flat",
    title: "Flat Roof Installation",
    paragraphs: [
      "Flat roofs might be more commonly found on commercial properties than local homes, but flat roofs are still a great choice for any homeowner. They provide additional space to install HVAC systems, solar panels, home gardens, and more.",
      "Flat roofs are also easier to access for maintenance, making upkeep more convenient over time. With the right materials and professional installation, a flat roof can offer both durability and modern curb appeal.",
    ],
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Flat commercial roof and sky",
  },
  {
    id: "metal",
    title: "Metal Roof Installation",
    paragraphs: [
      "Metal roofs are a great choice for the Florida weather because they excel at reflecting sunlight, resisting high winds, and shedding rain quickly. They’re durable, long-lasting roofing systems that offer a sleek and modern appearance.",
      "A metal roof is a long-lasting, energy-efficient option that brings both performance and curb appeal.",
    ],
    image:
      "https://images.unsplash.com/photo-1632778149955-e80f8e42cb1b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Metal roof on a home",
  },
  {
    id: "shingle",
    title: "Shingle Roof Installation",
    paragraphs: [
      "The most common type of roofing system across Central Florida and beyond, shingle roofs provide a blend of style and performance. They can complement almost any home design and come in a wide range of colors and textures.",
      "Shingle roofs are relatively quick to install and provide reliable performance in Florida’s ever-changing weather. With proper installation, they can stand up to wind, rain, and sun for years.",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "House with shingle roof",
  },
  {
    id: "slate",
    title: "Slate Roof Installation",
    paragraphs: [
      "Slate roofs, made from natural stone, provide a distinct and long-lasting roofing solution that adds timeless beauty to any home. Known for their durability, slate tiles can last over a century with proper care.",
      "They offer excellent resistance to fire, moisture, and harsh weather, making them a premium choice for homeowners who want both performance and elegance.",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Slate-style roof detail on a home",
  },
  {
    id: "specialty",
    title: "Specialty Roof Installation",
    paragraphs: [
      "Have a unique vision in mind? That’s where a specialty roof can come into play!",
      "Whether it’s custom shapes or a specific material, specialty roofs from Summit Ridge Roofing (Demo) can be tailored to meet specific performance and aesthetic needs. Our team works closely with you to design and install a roof that fits your vision.",
      "With expert craftsmanship, even the most complex designs are within reach.",
    ],
    image:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Distinctive residential roof architecture",
  },
  {
    id: "tile",
    title: "Tile Roof Installation",
    paragraphs: [
      "While they aren’t as common in many other parts of the country, tile roofs provide excellent protection for Florida homeowners.",
      "Their ability to withstand high temperatures and harsh sun makes them a smart, energy-efficient choice for the region. Tile roofs also hold up well against heavy rain and strong winds, offering both beauty and resilience.",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Tile roof on a Florida home",
  },
  {
    id: "tpo",
    title: "TPO Roof Installation",
    paragraphs: [
      "TPO is an excellent material for flat roofs. It is known for its reflective surface, helping reduce heat absorption, and can improve energy efficiency.",
      "It’s also resistant to UV rays, punctures, and chemical exposure, making it ideal for Florida’s tough conditions. TPO is lightweight and flexible, which makes installation faster and easier.",
    ],
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Flat commercial roof and sky (stock photo)",
  },
];

export const roofInstallDoneRight = {
  heading: "Roof Installations Done Right — The First Time",
  blocks: [
    {
      title: "Thorough Solutions",
      paragraphs: [
        "Your roof is more than just a crown that sits on top of your home; it’s a comprehensive system of various components that all work together to protect your home against the Central Florida weather.",
        "That’s why when it comes to your roof, there’s no time for shortcuts. A roof must be properly installed to protect against leaks, energy loss, and costly repairs down the road.",
      ],
    },
    {
      title: "Precise, Accurate Installations",
      paragraphs: [
        "At Summit Ridge Roofing (Demo), we believe that every roof should be installed with precision and care because getting it right the first time means long-term protection, better performance, and greater peace of mind.",
        "Your home deserves nothing less.",
      ],
    },
    {
      title: "Complete Roof Care",
      paragraphs: [
        "At Summit Ridge Roofing (Demo), we don’t stop at installations. We offer comprehensive services so you always have a team you trust to help with all of your roofing needs, whatever they may be.",
      ],
    },
  ],
  financingCta: "Explore Financing",
};

export const roofInstallClosing = {
  heading: "Roof Installation Services in Central Florida",
  body:
    "Central Florida’s weather can make it tough for your roof to stay strong and secure. Get a durable roof you can trust from Summit Ridge Roofing (Demo)! Reach out to our team today to request a free estimate.",
  cta: "Schedule a Free Estimate",
};
