import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  
 spaceMissions = [
  {title: "Apollo 11", content: "Apollo 11 was the historic NASA mission that first landed humans on the Moon in 1969. Commander Neil Armstrong became the first person to step onto the lunar surface, followed by Buzz Aldrin, while Michael Collins orbited above. It marked a defining moment in human space exploration. The mission inspired generations to dream beyond Earth."},
  {title: "Voyager 1", content: "Launched in 1977, Voyager 1 is a space probe that has traveled beyond our solar system into interstellar space. It carries the Golden Record, a message for any extraterrestrial life it may encounter. Voyager 1 continues to send back valuable scientific data decades later. Its journey redefines our understanding of space."},
  {title: "Mars Rover Perseverance", content: "NASA's Perseverance Rover landed on Mars in February 2021, tasked with searching for signs of ancient microbial life. It carries advanced instruments, takes high-resolution images, and collects rock samples for possible return to Earth. It also deployed the first Martian helicopter, Ingenuity. Perseverance represents humanity’s ambition to explore new worlds."},
  {title: "Hubble Telescope", content: "The Hubble Space Telescope, launched in 1990, has provided stunning images of distant galaxies, nebulae, and planets. Floating above Earth's atmosphere allows it to capture uninterrupted, clear cosmic images. Its observations have deepened our understanding of the universe’s age, expansion, and formation. Hubble remains a symbol of human curiosity and capability."},
  {title: "Chandrayaan-2", content: "India’s Chandrayaan-2, launched in 2019, aimed to explore the Moon’s south polar region, which holds potential clues about water ice deposits. The mission involved an orbiter, a lander, and a rover. While the lander faced challenges, the orbiter continues transmitting valuable lunar data. The mission highlighted India's growing presence in space exploration."}
];


 worldCuisines = [
  {title: "Italian", content: "Italian cuisine is beloved for its emphasis on fresh ingredients, simple techniques, and bold flavors. Dishes like pasta, pizza, and risotto are enjoyed worldwide, often accompanied by fine wines. Olive oil, tomatoes, and herbs are staples in Italian cooking. It’s a culinary tradition that celebrates both comfort and elegance."},
  {title: "Mexican", content: "Mexican cuisine offers a vibrant blend of indigenous and Spanish influences, rich in spices, colors, and textures. Tacos, enchiladas, and tamales are popular staples, often paired with fresh salsas and guacamole. Corn, beans, and chili peppers feature prominently in recipes. The food reflects the spirit and warmth of Mexican culture."},
  {title: "Japanese", content: "Japanese cuisine emphasizes balance, seasonality, and visual presentation. Sushi, ramen, and tempura showcase delicate flavors and meticulous preparation methods. Fresh seafood, rice, and fermented foods play key roles in the diet. It combines health, tradition, and artistry on every plate."},
  {title: "Lebanese", content: "Lebanese food blends Middle Eastern flavors with Mediterranean freshness. Common dishes like hummus, tabbouleh, and shawarma bring together herbs, olive oil, and grains. Meals are often shared, creating a warm sense of community. It's a cuisine that celebrates hospitality and cultural heritage."},
  {title: "Thai", content: "Thai cuisine is known for its balance of sweet, sour, salty, and spicy flavors. Dishes often feature fresh herbs, coconut milk, and noodles, like in pad Thai or green curry. Street food culture thrives in Thailand, offering dishes bursting with color and taste. It's a cuisine full of warmth and iety."}
];


 mountainRanges = [
  {title: "Himalayas", content: "The Himalayas span five countries and include Mount Everest, the world’s tallest peak. They influence local climates, support rich biodiversity, and provide water resources for millions. Home to diverse cultures and spiritual traditions, the Himalayas are both a natural wonder and a cultural treasure."},
  {title: "Andes", content: "Stretching along the western edge of South America, the Andes are the longest continental mountain range. They offer stunning landscapes, from volcanoes to glacial lakes. The range also sustains ancient cultures like the Inca and supports vital agricultural communities. The Andes are a blend of natural beauty and human history."},
  {title: "Alps", content: "The Alps, crossing eight European countries, are famed for their winter resorts and picturesque villages. They play an important role in tourism, farming, and culture in the region. Hiking, skiing, and mountaineering attract millions of visitors annually. The Alps are a symbol of European natural beauty."},
  {title: "Rockies", content: "The Rocky Mountains stretch from Canada to the southwestern United States, offering dramatic peaks and diverse wildlife. They are a popular destination for hiking, skiing, and camping. The Rockies also hold historical significance for early exploration and settlement in North America."},
  {title: "Atlas Mountains", content: "The Atlas Mountains in North Africa pass through Morocco, Algeria, and Tunisia. They are home to the Berber people and a iety of ecosystems. The range offers stunning views, unique flora, and challenging hiking routes. It’s a lesser-known gem for adventurous travelers."}
];


 famousAuthors = [
  {title: "William Shakespeare", content: "Often called the Bard of Avon, William Shakespeare wrote plays, sonnets, and poems that have shaped literature for centuries. His works explore themes of love, power, jealousy, and ambition. Plays like Hamlet and Romeo and Juliet remain timeless cultural touchstones. His influence on language and storytelling is immeasurable."},
  {title: "Jane Austen", content: "Jane Austen is celebrated for her keen observations of social manners and relationships in the 18th century. Novels like Pride and Prejudice combine romance, wit, and commentary on class. She crafted characters that feel real and relatable even today. Austen’s work continues to inspire modern adaptations."},
  {title: "Mark Twain", content: "Mark Twain, born Samuel Clemens, captured American life along the Mississippi River in classics like The Adventures of Tom Sawyer. His humor, social criticism, and vivid storytelling made him one of America’s greatest authors. Twain's sharp wit still resonates with readers worldwide."},
  {title: "Agatha Christie", content: "Agatha Christie, the 'Queen of Mystery', authored dozens of detective novels and short stories. Her characters Hercule Poirot and Miss Marple are iconic figures in crime fiction. Christie’s complex plots and clever twists kept readers guessing until the last page."},
  {title: "Gabriel García Márquez", content: "Colombian novelist Gabriel García Márquez brought magical realism to the forefront with works like One Hundred Years of Solitude. He weaves political and cultural history into deeply human stories. Márquez’s lush prose and imaginative worlds have earned him global acclaim."}
];


 prehistoricAnimals = [
  {title: "Tyrannosaurus Rex", content: "The T. rex was one of the largest land predators to walk the Earth during the Late Cretaceous period. It had powerful jaws, massive teeth, and exceptional hunting abilities. Fossil evidence offers clues about its diet and behavior. The T. rex remains an icon in paleontology and popular culture."},
  {title: "Triceratops", content: "Known for its three horns and large frill, the Triceratops was a herbivore of the late Cretaceous era. Its horns likely served for defense and mating displays. Fossils are frequently found in North America, making it a well-studied dinosaur."},
  {title: "Woolly Mammoth", content: "The woolly mammoth roamed cold, Ice Age landscapes, covered in long fur to survive the freezing temperatures. Closely related to modern elephants, mammoths had long tusks for foraging and defense. Extinction occurred about 4,000 years ago, but frozen remains offer fascinating insights."},
  {title: "Pteranodon", content: "Pteranodons were large flying reptiles of the Late Cretaceous, not dinosaurs but pterosaurs. With wingspans over 20 feet, they were skilled gliders over prehistoric seas. Their fossils help us understand flight evolution in vertebrates."},
  {title: "Megalodon", content: "The Megalodon was a massive prehistoric shark, estimated to reach over 50 feet in length. It dominated oceans millions of years ago, preying on whales and large fish. Its extinction remains a topic of scientific research and debate."}
];


 famousInventions = [
  {title: "Printing Press", content: "Invented by Johannes Gutenberg in the mid-15th century, the printing press revolutionized the spread of knowledge. It made books affordable and widely available, fueling mass literacy and cultural movements like the Renaissance. By mechanizing the process of reproducing text, it transformed communication forever."},
  {title: "Telephone", content: "The telephone, developed by Alexander Graham Bell in 1876, allowed real-time voice communication over long distances. It connected families, businesses, and governments like never before. This invention laid the foundation for today’s mobile and internet-based communications."},
  {title: "Light Bulb", content: "The light bulb, perfected by Thomas Edison, brought safe, practical electric lighting into homes and industries. It replaced gas lamps and candles, making nighttime productivity possible. This invention paved the way for modern electrical infrastructure."},
  {title: "Airplane", content: "The Wright brothers’ first successful flight in 1903 ushered in the era of aviation. Air travel connected distant parts of the world in hours rather than weeks. The airplane has since transformed transportation, tourism, and global commerce."},
  {title: "Internet", content: "The internet emerged from military research in the late 20th century and evolved into the backbone of global communication. It enables instant information sharing, online trade, and social connections. Today, billions depend on it for work, study, and daily life."}
];


 movieGenres = [
  {title: "Action", content: "Action films are designed for excitement, often featuring daring stunts, battles, and fast-paced sequences. They keep audiences engaged with high stakes and physical challenges. Many iconic action films have shaped popular culture with heroic characters and memorable confrontations."},
  {title: "Comedy", content: "Comedy films aim to entertain and amuse through humor, wit, and absurd situations. From slapstick to satire, the genre offers diverse substyles that appeal to ied audiences. A good comedy often becomes timeless through memorable lines and relatable humor."},
  {title: "Horror", content: "Horror taps into primal fears, creating suspense and terror through unsettling imagery, music, and storytelling. Whether supernatural or psychological, horror movies thrive on shock value and tension. They explore the dark side of human imagination."},
  {title: "Romance", content: "Romance films focus on love stories and emotional connections between characters. They may be heartwarming or tragic, often focusing on personal growth through relationships. The genre remains perennially popular for its relatability and emotional depth."},
  {title: "Science Fiction", content: "Science fiction explores futuristic concepts, advanced technology, and alternate realities. It often poses philosophical questions about humanity’s future and ethics. From space adventures to dystopian worlds, sci-fi pushes the boundaries of imagination and creativity."}
];


 musicalGenres = [
  {title: "Jazz", content: "Jazz originated in the African-American communities of New Orleans in the late 19th century. It’s defined by improvisation, syncopated rhythms, and expressive melodies. The genre has influenced countless other musical styles worldwide."},
  {title: "Classical", content: "Classical music spans centuries of composed works, from the Baroque to the Romantic eras. Performed by orchestras and soloists, it highlights technical skill and thematic development. It continues to inspire contemporary music."},
  {title: "Rock", content: "Rock music emerged in the 1950s, blending blues, country, and rhythm & blues. It’s recognized for its strong beats, electric guitars, and passionate vocals. Rock culture has shaped fashion, attitudes, and social movements."},
  {title: "Hip Hop", content: "Hip hop grew from the Bronx in the 1970s, combining rap, DJing, breakdancing, and graffiti art. It became a global cultural movement, giving voice to social and political issues."},
  {title: "Reggae", content: "Born in Jamaica, reggae blends ska, rocksteady, and African rhythms. Bob Marley brought it to international fame. Its laid-back beats often carry messages of peace, love, and social justice."}
];


 techInnovations = [
  {title: "Artificial Intelligence", content: "AI allows machines to simulate human intelligence, enabling learning, problem solving, and decision-making. From voice assistants to autonomous vehicles, AI is transforming industries globally. It raises both exciting possibilities and ethical challenges."},
  {title: "Blockchain", content: "Blockchain is a decentralized ledger system that records transactions securely and transparently. Initially built for cryptocurrency, it now supports sectors from supply chain to healthcare. It’s valued for trust without intermediaries."},
  {title: "3D Printing", content: "3D printing enables the creation of solid objects from digital models, layer by layer. It’s used in manufacturing, medicine, and even food production. The technology encourages rapid prototyping and customization."},
  {title: "Virtual Reality", content: "VR immerses users in simulated worlds using headsets and sensors. It’s popular in gaming, education, and training simulations. VR opens new ways to experience environments and interact digitally."},
  {title: "Quantum Computing", content: "Quantum computers use quantum bits to process complex calculations at unprecedented speeds. They offer potential breakthroughs in cryptography, material science, and AI. The technology is still in experimental stages but highly promising."}
];


 famousRivers = [
  {title: "Nile", content: "The Nile River flows through northeastern Africa and is often called the lifeline of Egypt. It has supported civilizations for thousands of years, providing water, transportation, and fertile land."},
  {title: "Amazon", content: "The Amazon River in South America is the largest by water volume. It nourishes the world’s largest rainforest, home to an unparalleled diversity of wildlife."},
  {title: "Yangtze", content: "China’s Yangtze River is Asia’s longest, vital for feeding agriculture and cities. It holds historical, cultural, and economic importance for the region."},
  {title: "Mississippi", content: "The Mississippi River flows through the US heartland, crucial to trade and agriculture. It has inspired countless American songs and stories."},
  {title: "Danube", content: "The Danube passes through multiple European countries, connecting cultures and economies. Its scenic beauty has inspired music, literature, and tourism."}
];


 ancientStructures = [
  {title: "Pyramids of Giza", content: "Built over 4,000 years ago in Egypt, these pyramids remain wonders of engineering. They served as tombs for pharaohs and stand as symbols of ancient Egyptian power."},
  {title: "Colosseum", content: "Rome’s Colosseum hosted gladiator contests and public spectacles nearly 2,000 years ago. It remains a striking reminder of Roman architecture and entertainment."},
  {title: "Great Wall of China", content: "Spanning thousands of miles, the Great Wall was built to protect China from invasions. It’s an enduring symbol of determination and craftsmanship."},
  {title: "Machu Picchu", content: "High in the Andes, this Incan city is famed for its terraces, temples, and breathtaking scenery. It draws millions seeking historical wonder."},
  {title: "Stonehenge", content: "Stonehenge in England is a prehistoric monument whose purpose remains debated. Its massive stones have stood for millennia, inspiring mystery and awe."}
];


 boardGames = [
  {title: "Chess", content: "Chess is a strategic game played on an 8x8 board. Originating in India, it teaches tactical planning and foresight. It’s a test of skill enjoyed globally across ages."},
  {title: "Monopoly", content: "Monopoly challenges players to buy, trade, and manage properties, aiming to bankrupt opponents. It’s a classic game of strategy, negotiation, and luck."},
  {title: "Scrabble", content: "Scrabble rewards vocabulary and creativity, with players forming words on a grid for points. It’s fun for honing language skills."},
  {title: "Catan", content: "In Catan, players build settlements, roads, and cities while trading resources. The game blends strategy, luck, and negotiation."},
  {title: "Clue", content: "Clue is a mystery-solving game where players deduce the culprit, weapon, and location of a crime. It’s a mix of deduction and luck."}
];


 musicalInstrumentsWorld = [
  {title: "Sitar", content: "The sitar is a plucked string instrument from India, renowned for its complex sound. It’s vital in classical Indian music and recognized worldwide."},
  {title: "Djembe", content: "The djembe is a West African drum played with bare hands. It produces rich tones and is used in cultural ceremonies and performances."},
  {title: "Bagpipes", content: "Bagpipes are wind instruments associated with Scotland. They produce a continuous, resonant sound using air from a bag squeezed by the arm."},
  {title: "Pan Flute", content: "The pan flute is made of multiple pipes of ying lengths. Common in South American folk music, it produces gentle, airy melodies."},
  {title: "Erhu", content: "The erhu is a two-stringed bowed instrument from China, known for its expressive tones. It’s often called the ‘Chinese violin’."}
];


 festivalsWorld = [
  {title: "Diwali", content: "Diwali, the Hindu festival of lights, celebrates victory of light over darkness. Homes are decorated with lamps, fireworks fill the sky, and families exchange sweets."},
  {title: "Carnival", content: "Carnival is a vibrant festival celebrated in places like Brazil, with parades, music, dancing, and elaborate costumes. It marks a joyful pre-Lent tradition."},
  {title: "Oktoberfest", content: "Originating in Munich, Oktoberfest is the world’s largest beer festival. It features traditional Baian music, dancing, and hearty food."},
  {title: "Chinese New Year", content: "Chinese New Year welcomes the lunar calendar’s start with dragon dances, red lanterns, and family feasts. It’s steeped in customs and symbolism."},
  {title: "Thanksgiving", content: "Thanksgiving in the US is celebrated with feasts, gratitude, and family gatherings, rooted in the harvest traditions of early settlers."}
];


 wondersOfNature = [
  {title: "Grand Canyon", content: "Carved by the Colorado River over millions of years, the Grand Canyon reveals stunning geological history. Its vastness and colorful layers attract millions of visitors."},
  {title: "Aurora Borealis", content: "The Northern Lights illuminate the polar skies with glowing colors, caused by charged solar particles interacting with Earth’s magnetic field."},
  {title: "Victoria Falls", content: "Straddling Zambia and Zimbabwe, Victoria Falls is one of the largest waterfalls in the world, renowned for its thunderous roar and misty spray."},
  {title: "Great Barrier Reef", content: "Off Australia’s coast, this coral reef system is the largest on Earth, teeming with marine life. It’s a UNESCO World Heritage Site."},
  {title: "Mount Everest", content: "The tallest mountain above sea level stands in the Himalayas, drawing climbers from across the world despite extreme challenges."}
];


product = [
    {
      id: 1,
      title: 'Essence Mascara Lash Princess',
      description:
        'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.',
      category: 'beauty',
      price: 9.99,
      discountPercentage: 10.48,
      rating: 2.56,
      stock: 99,
      tags: ['beauty', 'mascara'],
      brand: 'Essence',
      sku: 'BEA-ESS-ESS-001',
      weight: 4,
      dimensions: {
        width: 15.14,
        height: 13.08,
        depth: 22.99,
      },
      warrantyInformation: '1 week warranty',
      shippingInformation: 'Ships in 3-5 business days',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 3,
          comment: 'Would not recommend!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Eleanor Collins',
          reviewerEmail: 'eleanor.collins@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Very satisfied!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Lucas Gordon',
          reviewerEmail: 'lucas.gordon@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Highly impressed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Eleanor Collins',
          reviewerEmail: 'eleanor.collins@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 48,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '5784719087687',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
    },


    {
      id: 2,
      title: 'Eyeshadow Pate with Mirror',
      description:
        "The Eyeshadow Pate with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
      category: 'beauty',
      price: 19.99,
      discountPercentage: 18.19,
      rating: 2.86,
      stock: 34,
      tags: ['beauty', 'eyeshadow'],
      brand: 'Glamour Beauty',
      sku: 'BEA-GLA-EYE-002',
      weight: 9,
      dimensions: {
        width: 9.26,
        height: 22.47,
        depth: 27.67,
      },
      warrantyInformation: '1 year warranty',
      shippingInformation: 'Ships in 2 weeks',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 5,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Savannah Gomez',
          reviewerEmail: 'savannah.gomez@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Awesome product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Christian Perez',
          reviewerEmail: 'christian.perez@x.dummyjson.com',
        },
        {
          rating: 1,
          comment: 'Poor quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Nicholas Bailey',
          reviewerEmail: 'nicholas.bailey@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 20,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '9170275171413',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-pate-with-mirror/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-pate-with-mirror/thumbnail.webp',
    },
    {
      id: 3,
      title: 'Powder Canister',
      description:
        'The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.',
      category: 'beauty',
      price: 14.99,
      discountPercentage: 9.84,
      rating: 4.64,
      stock: 89,
      tags: ['beauty', 'face powder'],
      brand: 'Velvet Touch',
      sku: 'BEA-VEL-POW-003',
      weight: 8,
      dimensions: {
        width: 29.27,
        height: 27.93,
        depth: 20.59,
      },
      warrantyInformation: '3 months warranty',
      shippingInformation: 'Ships in 1-2 business days',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Would buy again!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Alexander Jones',
          reviewerEmail: 'alexander.jones@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Highly impressed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Elijah Cruz',
          reviewerEmail: 'elijah.cruz@x.dummyjson.com',
        },
        {
          rating: 1,
          comment: 'Very dissatisfied!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Avery Perez',
          reviewerEmail: 'avery.perez@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 22,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '8418883906837',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp',
    },
    {
      id: 4,
      title: 'Red Lipstick',
      description:
        'The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.',
      category: 'beauty',
      price: 12.99,
      discountPercentage: 12.16,
      rating: 4.36,
      stock: 91,
      tags: ['beauty', 'lipstick'],
      brand: 'Chic Cosmetics',
      sku: 'BEA-CHI-LIP-004',
      weight: 1,
      dimensions: {
        width: 18.11,
        height: 28.38,
        depth: 22.17,
      },
      warrantyInformation: '3 year warranty',
      shippingInformation: 'Ships in 1 week',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Liam Garcia',
          reviewerEmail: 'liam.garcia@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Ruby Andrews',
          reviewerEmail: 'ruby.andrews@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Would buy again!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Clara Berry',
          reviewerEmail: 'clara.berry@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 40,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '9467746727219',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp',
    },

    {
      id: 5,
      title: 'Red Nail Polish',
      description:
        'The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.',
      category: 'beauty',
      price: 8.99,
      discountPercentage: 11.44,
      rating: 4.32,
      stock: 79,
      tags: ['beauty', 'nail polish'],
      brand: 'Nail Couture',
      sku: 'BEA-NAI-NAI-005',
      weight: 8,
      dimensions: {
        width: 21.63,
        height: 16.48,
        depth: 29.84,
      },
      warrantyInformation: '1 month warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 2,
          comment: 'Poor quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Benjamin Wilson',
          reviewerEmail: 'benjamin.wilson@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Liam Smith',
          reviewerEmail: 'liam.smith@x.dummyjson.com',
        },
        {
          rating: 1,
          comment: 'Very unhappy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Clara Berry',
          reviewerEmail: 'clara.berry@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 22,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '4063010628104',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp',
    },
    {
      id: 6,
      title: 'Calvin Klein CK One',
      description:
        "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.",
      category: 'fragrances',
      price: 49.99,
      discountPercentage: 1.89,
      rating: 4.37,
      stock: 29,
      tags: ['fragrances', 'perfumes'],
      brand: 'Calvin Klein',
      sku: 'FRA-CAL-CAL-006',
      weight: 7,
      dimensions: {
        width: 29.36,
        height: 27.76,
        depth: 20.72,
      },
      warrantyInformation: '1 week warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 2,
          comment: 'Very disappointed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Layla Young',
          reviewerEmail: 'layla.young@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Fast shipping!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Daniel Cook',
          reviewerEmail: 'daniel.cook@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Not as described!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Jacob Cooper',
          reviewerEmail: 'jacob.cooper@x.dummyjson.com',
        },
      ],
      returnPolicy: '90 days return policy',
      minimumOrderQuantity: 9,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '2451534060749',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/2.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp',
    },
    {
      id: 7,
      title: 'Chanel Coco Noir Eau De',
      description:
        'Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.',
      category: 'fragrances',
      price: 129.99,
      discountPercentage: 16.51,
      rating: 4.26,
      stock: 58,
      tags: ['fragrances', 'perfumes'],
      brand: 'Chanel',
      sku: 'FRA-CHA-CHA-007',
      weight: 7,
      dimensions: {
        width: 24.5,
        height: 25.7,
        depth: 25.98,
      },
      warrantyInformation: '3 year warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Highly impressed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Ruby Andrews',
          reviewerEmail: 'ruby.andrews@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Awesome product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Leah Henderson',
          reviewerEmail: 'leah.henderson@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Very happy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Xavier Wright',
          reviewerEmail: 'xavier.wright@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 1,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '4091737746820',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/2.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp',
    },
    {
      id: 8,
      title: "Dior J'adore",
      description:
        "J'adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.",
      category: 'fragrances',
      price: 89.99,
      discountPercentage: 14.72,
      rating: 3.8,
      stock: 98,
      tags: ['fragrances', 'perfumes'],
      brand: 'Dior',
      sku: 'FRA-DIO-DIO-008',
      weight: 4,
      dimensions: {
        width: 27.67,
        height: 28.28,
        depth: 11.83,
      },
      warrantyInformation: '1 week warranty',
      shippingInformation: 'Ships in 2 weeks',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 5,
          comment: 'Great value for money!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Nicholas Bailey',
          reviewerEmail: 'nicholas.bailey@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Great value for money!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Penelope Harper',
          reviewerEmail: 'penelope.harper@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Emma Miller',
          reviewerEmail: 'emma.miller@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 10,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '1445086097250',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/2.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp",
    },
    {
      id: 9,
      title: 'Dolce Shine Eau de',
      description:
        "Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance, featuring notes of mango, jasmine, and blonde woods. It's a joyful and youthful scent.",
      category: 'fragrances',
      price: 69.99,
      discountPercentage: 0.62,
      rating: 3.96,
      stock: 4,
      tags: ['fragrances', 'perfumes'],
      brand: 'Dolce & Gabbana',
      sku: 'FRA-DOL-DOL-009',
      weight: 6,
      dimensions: {
        width: 27.28,
        height: 29.88,
        depth: 18.3,
      },
      warrantyInformation: '3 year warranty',
      shippingInformation: 'Ships in 1 month',
      availabilityStatus: 'Low Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Would buy again!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Mateo Bennett',
          reviewerEmail: 'mateo.bennett@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Highly recommended!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Nolan Gonzalez',
          reviewerEmail: 'nolan.gonzalez@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Very happy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Aurora Lawson',
          reviewerEmail: 'aurora.lawson@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 2,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '3023868210708',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/2.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp',
    },
    {
      id: 10,
      title: 'Gucci Bloom Eau de',
      description:
        "Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It's a modern and romantic scent.",
      category: 'fragrances',
      price: 79.99,
      discountPercentage: 14.39,
      rating: 2.74,
      stock: 91,
      tags: ['fragrances', 'perfumes'],
      brand: 'Gucci',
      sku: 'FRA-GUC-GUC-010',
      weight: 7,
      dimensions: {
        width: 20.92,
        height: 21.68,
        depth: 11.2,
      },
      warrantyInformation: '6 months warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 1,
          comment: 'Very dissatisfied!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Cameron Perez',
          reviewerEmail: 'cameron.perez@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Very happy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Daniel Cook',
          reviewerEmail: 'daniel.cook@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Highly impressed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Addison Wright',
          reviewerEmail: 'addison.wright@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 2,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '3170832177880',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/2.webp',
        'https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp',
    },
    {
      id: 11,
      title: 'Annibale Colombo Bed',
      description:
        'The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.',
      category: 'furniture',
      price: 1899.99,
      discountPercentage: 8.57,
      rating: 4.77,
      stock: 88,
      tags: ['furniture', 'beds'],
      brand: 'Annibale Colombo',
      sku: 'FUR-ANN-ANN-011',
      weight: 10,
      dimensions: {
        width: 28.16,
        height: 25.36,
        depth: 17.28,
      },
      warrantyInformation: '1 year warranty',
      shippingInformation: 'Ships in 1 month',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 2,
          comment: 'Would not recommend!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Christopher West',
          reviewerEmail: 'christopher.west@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Highly impressed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Vivian Carter',
          reviewerEmail: 'vivian.carter@x.dummyjson.com',
        },
        {
          rating: 1,
          comment: 'Poor quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Mason Wright',
          reviewerEmail: 'mason.wright@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 1,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '3610757456581',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp',
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp',
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp',
    },
    {
      id: 12,
      title: 'Annibale Colombo Sofa',
      description:
        'The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.',
      category: 'furniture',
      price: 2499.99,
      discountPercentage: 14.4,
      rating: 3.92,
      stock: 60,
      tags: ['furniture', 'sofas'],
      brand: 'Annibale Colombo',
      sku: 'FUR-ANN-ANN-012',
      weight: 6,
      dimensions: {
        width: 12.75,
        height: 20.55,
        depth: 19.06,
      },
      warrantyInformation: 'Lifetime warranty',
      shippingInformation: 'Ships in 1 week',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 3,
          comment: 'Very unhappy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Christian Perez',
          reviewerEmail: 'christian.perez@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Fast shipping!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Lillian Bishop',
          reviewerEmail: 'lillian.bishop@x.dummyjson.com',
        },
        {
          rating: 1,
          comment: 'Poor quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Lillian Simmons',
          reviewerEmail: 'lillian.simmons@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 1,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '1777662847736',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp',
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp',
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp',
    },
    {
      id: 13,
      title: 'Bedside Table African Cherry',
      description:
        'The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.',
      category: 'furniture',
      price: 299.99,
      discountPercentage: 19.09,
      rating: 2.87,
      stock: 64,
      tags: ['furniture', 'bedside tables'],
      brand: 'Furniture Co.',
      sku: 'FUR-FUR-BED-013',
      weight: 2,
      dimensions: {
        width: 13.47,
        height: 24.99,
        depth: 27.35,
      },
      warrantyInformation: '5 year warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Excellent quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Aaliyah Hanson',
          reviewerEmail: 'aaliyah.hanson@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Excellent quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Liam Smith',
          reviewerEmail: 'liam.smith@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Highly recommended!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Avery Barnes',
          reviewerEmail: 'avery.barnes@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 3,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '6441287925979',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp',
        'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/2.webp',
        'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp',
    },
    {
      id: 14,
      title: 'Knoll Saarinen Executive Conference Chair',
      description:
        'The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.',
      category: 'furniture',
      price: 499.99,
      discountPercentage: 2.01,
      rating: 4.88,
      stock: 26,
      tags: ['furniture', 'office chairs'],
      brand: 'Knoll',
      sku: 'FUR-KNO-KNO-014',
      weight: 10,
      dimensions: {
        width: 13.81,
        height: 7.5,
        depth: 5.62,
      },
      warrantyInformation: '2 year warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 2,
          comment: 'Waste of money!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Ella Cook',
          reviewerEmail: 'ella.cook@x.dummyjson.com',
        },
        {
          rating: 2,
          comment: 'Very dissatisfied!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Clara Berry',
          reviewerEmail: 'clara.berry@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Would buy again!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Elena Long',
          reviewerEmail: 'elena.long@x.dummyjson.com',
        },
      ],
      returnPolicy: '60 days return policy',
      minimumOrderQuantity: 5,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '8919386859966',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp',
        'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp',
        'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp',
    },
    {
      id: 15,
      title: 'Wooden Bathroom Sink With Mirror',
      description:
        'The Wooden Bathroom Sink with Mirror is a unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.',
      category: 'furniture',
      price: 799.99,
      discountPercentage: 8.8,
      rating: 3.59,
      stock: 7,
      tags: ['furniture', 'bathroom'],
      brand: 'Bath Trends',
      sku: 'FUR-BAT-WOO-015',
      weight: 10,
      dimensions: {
        width: 7.98,
        height: 8.88,
        depth: 28.46,
      },
      warrantyInformation: '3 year warranty',
      shippingInformation: 'Ships in 3-5 business days',
      availabilityStatus: 'Low Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Fast shipping!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Logan Torres',
          reviewerEmail: 'logan.torres@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Very pleased!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Aria Parker',
          reviewerEmail: 'aria.parker@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Poor quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Dylan Wells',
          reviewerEmail: 'dylan.wells@x.dummyjson.com',
        },
      ],
      returnPolicy: '60 days return policy',
      minimumOrderQuantity: 2,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '1958104402873',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp',
        'https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/2.webp',
        'https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/3.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp',
    },
    {
      id: 16,
      title: 'Apple',
      description:
        'Fresh and crisp apples, perfect for snacking or incorporating into various recipes.',
      category: 'groceries',
      price: 1.99,
      discountPercentage: 12.62,
      rating: 4.19,
      stock: 8,
      tags: ['fruits'],
      sku: 'GRO-BRD-APP-016',
      weight: 9,
      dimensions: {
        width: 13.66,
        height: 11.01,
        depth: 9.73,
      },
      warrantyInformation: '3 year warranty',
      shippingInformation: 'Ships in 2 weeks',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 5,
          comment: 'Very satisfied!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Sophia Brown',
          reviewerEmail: 'sophia.brown@x.dummyjson.com',
        },
        {
          rating: 1,
          comment: 'Very dissatisfied!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Scart Bowman',
          reviewerEmail: 'scart.bowman@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Very unhappy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'William Gonzalez',
          reviewerEmail: 'william.gonzalez@x.dummyjson.com',
        },
      ],
      returnPolicy: '90 days return policy',
      minimumOrderQuantity: 7,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '7962803553314',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/apple/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp',
    },
    {
      id: 17,
      title: 'Beef Steak',
      description:
        'High-quality beef steak, great for grilling or cooking to your preferred level of doneness.',
      category: 'groceries',
      price: 12.99,
      discountPercentage: 9.61,
      rating: 4.47,
      stock: 86,
      tags: ['meat'],
      sku: 'GRO-BRD-BEE-017',
      weight: 10,
      dimensions: {
        width: 18.9,
        height: 5.77,
        depth: 18.57,
      },
      warrantyInformation: '3 year warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 3,
          comment: 'Would not recommend!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Eleanor Tyler',
          reviewerEmail: 'eleanor.tyler@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Fast shipping!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Alexander Jones',
          reviewerEmail: 'alexander.jones@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Great value for money!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Natalie Harris',
          reviewerEmail: 'natalie.harris@x.dummyjson.com',
        },
      ],
      returnPolicy: '60 days return policy',
      minimumOrderQuantity: 43,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '5640063409695',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp',
    },
    {
      id: 18,
      title: 'Cat Food',
      description:
        'Nutritious cat food formulated to meet the dietary needs of your feline friend.',
      category: 'groceries',
      price: 8.99,
      discountPercentage: 9.58,
      rating: 3.13,
      stock: 46,
      tags: ['pet supplies', 'cat food'],
      sku: 'GRO-BRD-FOO-018',
      weight: 10,
      dimensions: {
        width: 18.08,
        height: 9.26,
        depth: 21.86,
      },
      warrantyInformation: '1 year warranty',
      shippingInformation: 'Ships overnight',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 3,
          comment: 'Would not recommend!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Noah Lewis',
          reviewerEmail: 'noah.lewis@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Very unhappy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Ruby Andrews',
          reviewerEmail: 'ruby.andrews@x.dummyjson.com',
        },
        {
          rating: 2,
          comment: 'Very disappointed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Ethan Thompson',
          reviewerEmail: 'ethan.thompson@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 18,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '1483991328610',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp',
    },
    {
      id: 19,
      title: 'Chicken Meat',
      description:
        'Fresh and tender chicken meat, suitable for various culinary preparations.',
      category: 'groceries',
      price: 9.99,
      discountPercentage: 13.7,
      rating: 3.19,
      stock: 97,
      tags: ['meat'],
      sku: 'GRO-BRD-CHI-019',
      weight: 1,
      dimensions: {
        width: 11.03,
        height: 22.11,
        depth: 16.01,
      },
      warrantyInformation: '1 year warranty',
      shippingInformation: 'Ships in 1 month',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 5,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Mateo Bennett',
          reviewerEmail: 'mateo.bennett@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Highly recommended!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Jackson Evans',
          reviewerEmail: 'jackson.evans@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Not worth the price!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Sadie Morales',
          reviewerEmail: 'sadie.morales@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 22,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '8829514594521',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp',
        'https://cdn.dummyjson.com/product-images/groceries/chicken-meat/2.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/chicken-meat/thumbnail.webp',
    },
    {
      id: 20,
      title: 'Cooking Oil',
      description:
        'Versatile cooking oil suitable for frying, sautéing, and various culinary applications.',
      category: 'groceries',
      price: 4.99,
      discountPercentage: 9.33,
      rating: 4.8,
      stock: 10,
      tags: ['cooking essentials'],
      sku: 'GRO-BRD-COO-020',
      weight: 5,
      dimensions: {
        width: 19.95,
        height: 27.54,
        depth: 24.86,
      },
      warrantyInformation: 'Lifetime warranty',
      shippingInformation: 'Ships in 1-2 business days',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 5,
          comment: 'Very happy with my purchase!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Victoria McDonald',
          reviewerEmail: 'victoria.mcdonald@x.dummyjson.com',
        },
        {
          rating: 2,
          comment: 'Would not recommend!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Hazel Evans',
          reviewerEmail: 'hazel.evans@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Would buy again!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Zoe Bennett',
          reviewerEmail: 'zoe.bennett@x.dummyjson.com',
        },
      ],
      returnPolicy: '30 days return policy',
      minimumOrderQuantity: 46,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '4874727824518',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp',
    },
    {
      id: 21,
      title: 'Cucumber',
      description:
        'Crisp and hydrating cucumbers, ideal for salads, snacks, or as a refreshing side.',
      category: 'groceries',
      price: 1.49,
      discountPercentage: 0.16,
      rating: 4.07,
      stock: 84,
      tags: ['vegetables'],
      sku: 'GRO-BRD-CUC-021',
      weight: 4,
      dimensions: {
        width: 12.8,
        height: 28.38,
        depth: 21.34,
      },
      warrantyInformation: '2 year warranty',
      shippingInformation: 'Ships in 1-2 business days',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Lincoln Kelly',
          reviewerEmail: 'lincoln.kelly@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Great value for money!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Savannah Gomez',
          reviewerEmail: 'savannah.gomez@x.dummyjson.com',
        },
        {
          rating: 2,
          comment: 'Poor quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'James Davis',
          reviewerEmail: 'james.davis@x.dummyjson.com',
        },
      ],
      returnPolicy: '7 days return policy',
      minimumOrderQuantity: 2,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '5300066378225',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp',
    },
    {
      id: 22,
      title: 'Dog Food',
      description:
        'Specially formulated dog food designed to provide essential nutrients for your canine companion.',
      category: 'groceries',
      price: 10.99,
      discountPercentage: 10.27,
      rating: 4.55,
      stock: 71,
      tags: ['pet supplies', 'dog food'],
      sku: 'GRO-BRD-FOO-022',
      weight: 10,
      dimensions: {
        width: 16.93,
        height: 27.15,
        depth: 9.29,
      },
      warrantyInformation: 'No warranty',
      shippingInformation: 'Ships in 1-2 business days',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 5,
          comment: 'Excellent quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Nicholas Edwards',
          reviewerEmail: 'nicholas.edwards@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Awesome product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Zachary Lee',
          reviewerEmail: 'zachary.lee@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Nova Cooper',
          reviewerEmail: 'nova.cooper@x.dummyjson.com',
        },
      ],
      returnPolicy: '60 days return policy',
      minimumOrderQuantity: 43,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '5906686116469',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/dog-food/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp',
    },
    {
      id: 23,
      title: 'Eggs',
      description:
        'Fresh eggs, a versatile ingredient for baking, cooking, or breakfast.',
      category: 'groceries',
      price: 2.99,
      discountPercentage: 11.05,
      rating: 2.53,
      stock: 9,
      tags: ['dairy'],
      sku: 'GRO-BRD-EGG-023',
      weight: 2,
      dimensions: {
        width: 11.42,
        height: 7.44,
        depth: 16.95,
      },
      warrantyInformation: '1 week warranty',
      shippingInformation: 'Ships in 1 week',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 3,
          comment: 'Disappointing product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Penelope King',
          reviewerEmail: 'penelope.king@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Poor quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Eleanor Tyler',
          reviewerEmail: 'eleanor.tyler@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Very pleased!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Benjamin Foster',
          reviewerEmail: 'benjamin.foster@x.dummyjson.com',
        },
      ],
      returnPolicy: 'No return policy',
      minimumOrderQuantity: 32,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '3478638588469',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/eggs/thumbnail.webp',
    },
    {
      id: 24,
      title: 'Fish Steak',
      description:
        'Quality fish steak, suitable for grilling, baking, or pan-searing.',
      category: 'groceries',
      price: 14.99,
      discountPercentage: 4.23,
      rating: 3.78,
      stock: 74,
      tags: ['seafood'],
      sku: 'GRO-BRD-FIS-024',
      weight: 6,
      dimensions: {
        width: 14.95,
        height: 26.31,
        depth: 11.27,
      },
      warrantyInformation: '1 month warranty',
      shippingInformation: 'Ships in 3-5 business days',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 2,
          comment: 'Would not buy again!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Caleb Perkins',
          reviewerEmail: 'caleb.perkins@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Excellent quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Isabella Jackson',
          reviewerEmail: 'isabella.jackson@x.dummyjson.com',
        },
        {
          rating: 4,
          comment: 'Great value for money!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Nathan Dixon',
          reviewerEmail: 'nathan.dixon@x.dummyjson.com',
        },
      ],
      returnPolicy: '60 days return policy',
      minimumOrderQuantity: 50,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '9595036192098',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/fish-steak/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/fish-steak/thumbnail.webp',
    },
    {
      id: 25,
      title: 'Green Bell Pepper',
      description:
        'Fresh and vibrant green bell pepper, perfect for adding color and flavor to your dishes.',
      category: 'groceries',
      price: 1.29,
      discountPercentage: 0.16,
      rating: 3.25,
      stock: 33,
      tags: ['vegetables'],
      sku: 'GRO-BRD-GRE-025',
      weight: 2,
      dimensions: {
        width: 15.33,
        height: 26.65,
        depth: 14.44,
      },
      warrantyInformation: '1 month warranty',
      shippingInformation: 'Ships in 1 week',
      availabilityStatus: 'In Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Highly recommended!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Avery Carter',
          reviewerEmail: 'avery.carter@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Would not recommend!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Henry Hill',
          reviewerEmail: 'henry.hill@x.dummyjson.com',
        },
        {
          rating: 5,
          comment: 'Excellent quality!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Addison Wright',
          reviewerEmail: 'addison.wright@x.dummyjson.com',
        },
      ],
      returnPolicy: '30 days return policy',
      minimumOrderQuantity: 12,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '2365227493323',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp',
    },
    {
      id: 26,
      title: 'Green Chili Pepper',
      description:
        'Spicy green chili pepper, ideal for adding heat to your favorite recipes.',
      category: 'groceries',
      price: 0.99,
      discountPercentage: 1,
      rating: 3.66,
      stock: 3,
      tags: ['vegetables'],
      sku: 'GRO-BRD-GRE-026',
      weight: 7,
      dimensions: {
        width: 15.38,
        height: 18.12,
        depth: 19.92,
      },
      warrantyInformation: '2 year warranty',
      shippingInformation: 'Ships in 1 week',
      availabilityStatus: 'Low Stock',
      reviews: [
        {
          rating: 4,
          comment: 'Great product!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Luna Russell',
          reviewerEmail: 'luna.russell@x.dummyjson.com',
        },
        {
          rating: 1,
          comment: 'Waste of money!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Noah Lewis',
          reviewerEmail: 'noah.lewis@x.dummyjson.com',
        },
        {
          rating: 3,
          comment: 'Very disappointed!',
          date: '2025-04-30T09:41:02.053Z',
          reviewerName: 'Clara Berry',
          reviewerEmail: 'clara.berry@x.dummyjson.com',
        },
      ],
      returnPolicy: '30 days return policy',
      minimumOrderQuantity: 39,
      meta: {
        createdAt: '2025-04-30T09:41:02.053Z',
        updatedAt: '2025-04-30T09:41:02.053Z',
        barcode: '9335000538563',
        qrCode: 'https://cdn.dummyjson.com/public/qr-code.png',
      },
      images: [
        'https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/1.webp',
      ],
      thumbnail:
        'https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/thumbnail.webp',
    },
  ];

}





