'use strict';

/* ── DATA ────────────────────────────────────────────── */
const TOURS = [
  { id:1, type:'cultural', badge:'Popular', title:'Thimphu Highlights', desc:" Thimphu's Weekend Market, and the magnificent Tashichho Dzong.", img:'images/Parliament-Thimphu-Bhutan.jpg', days:5, nights:4, people:'Up to 8', rating:4.9, reviews:92, price:1350, includes:['Private Car & Guide','4-Star Hotels','All Meals','SDF & Visa Support'] ,
    overview:"Thimphu Highlights is a focused introduction to Bhutan's capital — a city where multi-storey traditional buildings sit beside monk-run monasteries and the King's private secretariat. Over five days you'll balance royal landmarks, working craft schools, and quiet hillside monasteries with time to walk the city's markets at your own pace.",
highlights:['Tashichho Dzong','Buddha Dordenma – Giant Buddha Statue','National Memorial Chorten','Folk Heritage Museum','Weekend Handicrafts Market','Motithang Takin Preserve','Sangaygang Viewpoint'],
itinerary:[
  { day:1, title:'Arrive in Paro, Transfer to Thimphu', blocks:[
    { heading:'Arrival & Transfer', distance:'Distance: 54 Km | Driving Time: 1 Hr 30 Min', text:'Your guide and driver meet you at Paro International Airport with a traditional khaddar welcome. The drive to Thimphu follows the Paro and Thimphu rivers through the villages of Bondey and Isuna.',
      places:['Chuzom River Confluence'], stay:['City Hotel','Hotel Bhutan','Namgay Heritage Hotel'] }
  ]},
  { day:2, title:'Thimphu City Sightseeing', blocks:[
    { heading:'Full Day in Thimphu', text:'Visit the Buddha Dordenma statue overlooking the valley, the National Memorial Chorten where locals circumambulate daily, and the Folk Heritage Museum for a look at rural Bhutanese life. Afternoon at the Arts and Crafts Vocational School to watch students master 13 traditional art forms.',
      places:['Buddha Dordenma','National Memorial Chorten','Folk Heritage Museum','Arts & Crafts Vocational School'], stay:['City Hotel','Hotel Bhutan'] }
  ]},
  { day:3, title:'Tashichho Dzong & Local Markets', blocks:[
    { heading:'Dzong Visit & Weekend Market', text:"Tashichho Dzong houses the King's throne room and the central monk body — open to visitors for an hour each evening outside of official functions. Stroll the Weekend Handicrafts Market for textiles, incense, and farm produce brought in from surrounding villages.",
      places:['Tashichho Dzong','Centenary Farmers Market','Motithang Takin Preserve'], stay:['City Hotel','Namgay Heritage Hotel'] }
  ]},
  { day:4, title:'Hike to Sangaygang & Textile Museum', blocks:[
    { heading:'Morning Hike', text:'A gentle 1-hour hike up to Sangaygang viewpoint above the Buddha Dordenma for panoramic views over the Thimphu valley.' },
    { heading:'Textile Museum & Free Afternoon', text:'Visit the National Textile Museum to see hand-woven kira and gho techniques passed down for generations, then enjoy free time for shopping along Norzin Lam.',
      places:['Sangaygang Viewpoint','National Textile Museum'], stay:['City Hotel','Hotel Bhutan'] }
  ]},
  { day:5, title:'Departure', blocks:[
    { heading:'Transfer to Paro Airport', distance:'Distance: 54 Km | Driving Time: 1 Hr 30 Min', text:'After breakfast, transfer back to Paro International Airport for your onward flight.' }
  ]}
],
  },
  { id:2, type:'cultural', badge:'Best Seller', title:'Punakha Valley Circuit', desc:'Punakha Dzong, Chimi Lhakhang Fertility Temple, and a scenic drive through Dochula Pass.', img:'images/25_Chimi_Lhakhang.jpg', days:6, nights:5, people:'Up to 10', rating:4.8, reviews:74, price:1640, includes:['Private Car & Driver-Guide','Boutique Hotels','Breakfast & Dinner','SDF Included'],
    overview:"This circuit pairs Bhutan's spiritual capital with its former winter seat of government. You'll cross Dochula Pass with its 108 chortens and Himalayan panorama, visit the fertility temple of Chimi Lhakhang, and stand before Punakha Dzong at the confluence of the Pho Chhu and Mo Chhu rivers — widely regarded as the most beautiful dzong in the country.",
highlights:['Dochula Pass – 108 Chortens','Punakha Dzong','Chimi Lhakhang – Fertility Temple','Punakha Suspension Bridge','Tashichho Dzong, Thimphu','Sopsokha Village Walk'],
itinerary:[
  { day:1, title:'Arrive in Paro, Transfer to Thimphu', blocks:[
    { heading:'Arrival & Transfer', distance:'Distance: 54 Km | Driving Time: 1 Hr 30 Min', text:'Welcomed on arrival and driven to Thimphu, following the river valley through Bondey and Isuna.', stay:['City Hotel','Hotel Bhutan'] }
  ]},
  { day:2, title:'Thimphu Sightseeing', blocks:[
    { heading:'City Highlights', text:'Visit Tashichho Dzong, the Buddha Dordenma, and the Folk Heritage Museum before an early night ahead of the drive to Punakha.',
      places:['Tashichho Dzong','Buddha Dordenma','Folk Heritage Museum'], stay:['City Hotel','Hotel Bhutan'] }
  ]},
  { day:3, title:'Drive to Punakha via Dochula Pass', blocks:[
    { heading:'Dochula Pass', distance:'Distance: 31 Km | Driving Time: 1 Hr', text:'At 3,100m, Dochula offers a 180-degree view of the Himalayan range and the 108 chortens built to honour Bhutanese soldiers.' },
    { heading:'Continue to Punakha', distance:'Distance: 63 Km | Driving Time: 1 Hr 30 Min', text:'Descend into the warmer Punakha valley, known for its rice terraces and orange orchards.',
      places:['Dochula Pass','Wangdue Valley'], stay:['Drubchhu Resort','Zhingkham Resort'] }
  ]},
  { day:4, title:'Punakha Dzong & Chimi Lhakhang', blocks:[
    { heading:'Punakha Dzong', text:'Built in 1637 at the confluence of the Pho Chhu and Mo Chhu rivers, this remains the winter residence of the Je Khenpo, Bhutan\'s religious head.' },
    { heading:'Chimi Lhakhang Walk', text:'A short walk through Sopsokha village to the Fertility Temple, associated with the "Divine Madman" Lama Drukpa Kuenley.',
      places:['Punakha Dzong','Punakha Suspension Bridge','Chimi Lhakhang'], stay:['Drubchhu Resort','Zhingkham Resort'] }
  ]},
  { day:5, title:'Return to Paro', blocks:[
    { heading:'Drive to Paro', distance:'Distance: 126 Km | Driving Time: 3 Hr 30 Min', text:'Retrace the route via Dochula and Chuzom to Paro, with time in the afternoon to visit Rinpung Dzong.',
      places:['Rinpung Dzong'], stay:['Tashi Namgay Resort','Le Meridien Paro Riverfront'] }
  ]},
  { day:6, title:'Departure', blocks:[
    { heading:'Transfer to Airport', text:'Transfer to Paro International Airport for your onward flight.' }
  ]}
],
   },
  { id:3, type:'trekking', badge:'Adventure', title:'Jomolhari Trek', desc:'A legendary 12-day Himalayan trek to the base of Mount Jomolhari at 4,080m.', img:'images/Jumolhaari-Base-Camp-Trek.jpg', days:12, nights:11, people:'Up to 6', rating:4.9, reviews:48, price:4250, includes:['Expert Trek Guide','Camping Gear','All Meals on Trek','SDF & Permits'],
    overview:"The Jomolhari Trek is Bhutan's classic high-altitude route, following an ancient trading trail along the Paro Chhu into the shadow of Mount Jomolhari (7,326m). The 12-day loop climbs through blue pine and rhododendron forest into alpine yak-herding country before descending via Lingshi and Thimphu, with two acclimatization days built in for safety.",
highlights:['Jomolhari Base Camp – 4,080m','Nele La Pass – 4,890m','Yaksa & Lingshi Dzong','Chebisa Village','Yak Herder Encounters','Gangyul & Barshong','Thimphu Valley Descent'],
itinerary:[
  { day:1, title:'Paro to Sharna Zampa', blocks:[
    { heading:'Trek Begins', text:'Drive to Drukgyel Dzong ruins and begin trekking along the Paro Chhu through farmland and forest to the first campsite.', places:['Drukgyel Dzong'], stay:['Camping – Sharna Zampa'] }
  ]},
  { day:2, title:'Sharna Zampa to Soi Thangthangka', blocks:[
    { heading:'Into the Forest', text:'A steady climb through fir and rhododendron forest along the river, with the first views of Jomolhari appearing near camp on a clear day.', stay:['Camping – Soi Thangthangka'] }
  ]},
  { day:3, title:'Soi Thangthangka to Jangothang', blocks:[
    { heading:'Jomolhari Base Camp', text:'The trail opens into high pasture as you approach Jangothang, the base camp beneath Jomolhari, with yak herder settlements scattered across the valley.', places:['Jomolhari Base Camp'], stay:['Camping – Jangothang'] }
  ]},
  { day:4, title:'Acclimatization Day at Jangothang', blocks:[
    { heading:'Rest & Side Hike', text:'A day to acclimatize with an optional side hike to Tshophu Lakes for closer views of Jomolhari and Jichu Drake.' }
  ]},
  { day:5, title:'Jangothang to Lingshi', blocks:[
    { heading:'Cross Nele La Pass', distance:'Pass altitude: 4,890m', text:'The trek\'s highest point, with views over the Tibetan border ranges before descending to Lingshi.', places:['Nele La Pass','Lingshi Dzong'], stay:['Camping – Lingshi'] }
  ]},
  { day:6, title:'Lingshi to Chebisa', blocks:[
    { heading:'Short Scenic Day', text:'A shorter walking day through Lingshi\'s farming settlements to the picturesque village of Chebisa, known for its waterfall and blue sheep.', stay:['Camping – Chebisa'] }
  ]},
  { day:7, title:'Chebisa to Shodu', blocks:[
    { heading:'Gombu La Pass', text:'Cross Gombu La Pass (4,410m) into high pasture used by yak herders, descending to camp beside the Thimphu Chhu headwaters.', stay:['Camping – Shodu'] }
  ]},
  { day:8, title:'Shodu to Barshong', blocks:[
    { heading:'Forest Descent', text:'The trail follows the river gorge through rhododendron and bamboo forest to Barshong, near the ruins of an old dzong.', stay:['Camping – Barshong'] }
  ]},
  { day:9, title:'Barshong to Dolam Kencho', blocks:[
    { heading:'River Valley Trail', text:'A long descent alongside the Thimphu Chhu through changing forest, camping near the river.', stay:['Camping – Dolam Kencho'] }
  ]},
  { day:10, title:'Dolam Kencho to Dodena, Drive to Thimphu', blocks:[
    { heading:'Trek Ends', text:'A final short walk down to the road-head at Dodena, where your vehicle meets you for the drive into Thimphu. Overnight in comfort after nine nights of camping.', stay:['City Hotel','Hotel Bhutan'] }
  ]},
  { day:11, title:'Thimphu Sightseeing', blocks:[
    { heading:'Rest Day in the Capital', text:'A relaxed day visiting Tashichho Dzong, the Buddha Dordenma, and the Folk Heritage Museum before transferring to Paro.',
      places:['Tashichho Dzong','Buddha Dordenma'], stay:['Tashi Namgay Resort'] }
  ]},
  { day:12, title:'Departure', blocks:[
    { heading:'Transfer to Airport', text:'Transfer to Paro International Airport for your onward flight.' }
  ]}
],
   },
  { id:4, type:'festival', badge:'Seasonal', title:'Thimphu Tshechu Festival', desc:"Immerse yourself in Bhutan's most vibrant masked dance festival at Tashichho Dzong each autumn.", img:'images/thimphu-tshechu.jpg', days:6, nights:5, people:'Up to 12', rating:5.0, reviews:61, price:2140,
    includes:['Bhutan visa fee','Government royalty & taxes','Dedicated English speaking tour guide','Dedicated tour vehicle and driver','3-star accommodation (twin sharing)','Daily 3 meals (B/L/D)','Airport transfers','Bottled water'],
    excludes:['Flights to and from Bhutan','Personal expense/shopping','Alcoholic Beverages','4 or 5 star accommodation (extra charges will apply)','Travel insurance','Entry fees to parks and monuments','Tips for guide and driver'],
    gallery: [
      { img:'images/thimphu-tshechu.jpg', tag:'Thimphu City' },
      { img:'images/Paro-Taktsang-1.jpg', tag:"The Tiger's Nest" }
    ],
    overview:"The Thimphu Tsechu is held at the courtyard of Tashichho dzong in Thimphu city. Join the locals for an immersive cultural experience. Watch the district monks put on a show to recreate Buddhist mythology. During the event, monks recreate Buddhist legends wearing colourful silk costumes and exquisitely hand-crafted masks depicting deities, demons, and animals. It is believed the sacred dances invoke deities to bless the congregation.",
    highlights:['Thimphu Tshechu','Hike to Paro Taktsang','The Tallest Sitting Buddha on a mountain top','Tashichodzong – 17th century Fort','Punakha Dzong','Home stay experience','Paro Museum'],
    itinerary: [
      { day:1, title:'Arrive in Paro', blocks:[
        { heading:'Arrive in Paro', text:'Your guide and driver will meet you at the airport.' },
        { heading:'Drive from Paro to Thimphu', distance:'Distance: 54 Km | Driving Time: 1 hour', text:"After a quick stop at your hotel and lunch, you'll spend the rest of the day exploring Thimphu.",
          places:['Thimphu','Authentic Craft Bazaar','Buddha Dordenma','Tashichhodzong','Motithang Takin Preserve','National Institute for Zorig Chusum'],
          stay:['City Hotel','Le Meridien','Hotel Bhutan'] }
      ]},
      { day:2, title:'Visit to the Thimphu Tsechu', blocks:[
        { heading:'Visit to the Thimphu Tsechu', text:'You will be escorted to Tashichhodzong, the venue for the main event. Get your camera and your senses ready for this colour fest. During the event, monks perform dances wearing colourful silk costumes and exquisitely hand-crafted masks depicting deities, demons, and animals. This is also an opportunity for you to try a traditional outfit. Highlights of the dance include the dance of the lord of the cremation ground and the narration of the judgment day after death according to Buddhist legend and the unfurling of Thongdrel (large applique) on the final day.',
          places:['Thimphu','Tashichhodzong'],
          stay:['City Hotel','Hotel Bhutan','Le Meridien'] }
      ]},
      { day:3, title:'Drive from Thimphu to Punakha', blocks:[
        { heading:'Drive from Thimphu to Dochula', distance:'Distance: 31 Km | Driving Time: 1 hour', text:'Dochula, at 3100 metres, is one of many motorable mountain passes in Bhutan. Take in the astonishing panoramic view of the snowcapped mountain range. The place also has a memorial, 108 identical stupas to commemorate the victory against insurgency and honour the fallen. Lunch will be served on your way to Punakha.' },
        { heading:'Drive to Punakha', distance:'Distance: 63 Km | Driving Time: 1 Hr 30 Mins', text:'A short hike to Chimi Lhakhang (the fertility temple) will take you through Sopsokha village. The unusual practice of worshipping phallus in Bhutanese culture originates from this village.',
          places:['Punakha','Dochula Pass','Lungchutse Hike',"Punakha Dzong - The Palace of Great Bliss",'Punakha Suspension Bridge','Chimi Lhakhang - The Fertility Temple'],
          stay:['Drubchhu Resort','Amankora Punakha','Dochula Resort','Zhingkham Resort'] }
      ]},
      { day:4, title:'Drive back to Paro', blocks:[
        { heading:'Drive from Punakha to Paro', distance:'Distance: 126 Km | Driving Time: 3 Hr 25 Min', text:'Start with an early drive back to Paro. After lunch, explore Paro town and nearby attractions.',
          places:['Paro','Paro Rinpung Dzong','National Museum Paro Ta Dzong','Kyichu Lhakhang','Drukgyel Dzong'],
          stay:['Haven Resort','Le Meridien Paro Riverfront','Tashi Namgay Resort'] }
      ]},
      { day:5, title:'Hike to Taktsang', blocks:[
        { heading:'Hike to Taktsang', text:"With a few days to acclimatise in Bhutan, you are now ready for the ultimate experience in Bhutan. An avid hiker will find this experience deeply rewarding. Bask in the scent of pine as you climb the trail in and out of the woods. Let your imagination run wild as your guide narrates the Buddhist mythology surrounding this place to keep you company on your hike. When you get to the top, let the cold mountain air, the waterfall cascading down the cliff, and the ambiance of a secluded monastery inspire a spiritual experience for you.",
          places:['Paro',"Tiger's Nest Hike"],
          stay:['Haven Resort','Tashi Namgay Resort','Le Meridien Paro Riverfront'] }
      ]},
      { day:6, title:'Depart From Paro', blocks:[
        { heading:'End of Trip', text:'Transfer to Paro International Airport for your onward flight.' }
      ]}
    ],
    payment:{
      terms:['The approval of tourists VISA is contingent on the full payment of the tour','Flight ticket payment is subject to the Ticketing Time Limit issued by the airlines'],
      cancellation:['30 to 15 days prior to arrival – 20% of the total tour cost will be levied as cancellation fee','14 to 7 days prior to arrival – 50% of the tour cost will be levied as cancellation fee','Less than a week prior to arrival – 100% cancellation charge will be levied as cancellation fee'],
      flightCancellation:'Subject to the cancellation terms of the Airline.',
      reschedule:'There are no charges for rescheduling your trip. However the minimum daily tariff, hotel rates, and airline charges are subject to change depending on your new travelling dates.'
    }
  },
  { id:5, type:'cultural', badge:'New', title:'Bumthang Spiritual Valley', desc:"Journey to Bhutan's spiritual heartland — ancient temples, cheese farms, and honey orchards.", img:'images/Bumthang-Dzong-.jpg', days:8, nights:7, people:'Up to 8', rating:4.8, reviews:39, price:2580, includes:['Private Car & Guide','Heritage Farmhouses','Local Cuisine','SDF Included'] ,
    overview:"Bumthang is considered the spiritual heartland of Bhutan, home to some of its oldest temples and the country's first Buddhist king's legacy. This journey travels east across the Pele La and Yotong La passes into a valley of apple orchards, cheese farms, and 7th-century temples, with time to slow down in Bhutan's least-touristed major region.",
    highlights:['Jakar Dzong','Kurjey Lhakhang','Jambay Lhakhang – 7th Century Temple','Tamshing Lhakhang','Swiss Cheese & Honey Farms','Trongsa Dzong','Chendebji Chorten'],
    itinerary:[
      { day:1, title:'Arrive in Paro, Transfer to Thimphu', blocks:[
        { heading:'Arrival & Transfer', distance:'Distance: 54 Km | Driving Time: 1 Hr 30 Min', text:'Traditional khaddar welcome on arrival, followed by the drive into Thimphu.', stay:['City Hotel','Hotel Bhutan'] }
      ]},
      { day:2, title:'Thimphu to Punakha', blocks:[
        { heading:'Via Dochula Pass', distance:'Distance: 77 Km | Driving Time: 2 Hr', text:'Cross Dochula Pass and its 108 chortens before descending into Punakha, visiting Punakha Dzong in the afternoon.', places:['Dochula Pass','Punakha Dzong'], stay:['Drubchhu Resort'] }
      ]},
      { day:3, title:'Punakha to Trongsa', blocks:[
        { heading:'Long Scenic Drive', distance:'Distance: 130 Km | Driving Time: 4 Hr', text:'Drive over Pele La Pass (3,420m) with a stop at Chendebji Chorten, arriving in Trongsa in time to visit Bhutan\'s largest dzong.', places:['Pele La Pass','Chendebji Chorten','Trongsa Dzong'], stay:['Yangkhil Resort'] }
      ]},
      { day:4, title:'Trongsa to Bumthang', blocks:[
        { heading:'Crossing Yotong La', distance:'Distance: 68 Km | Driving Time: 2 Hr', text:'Cross Yotong La Pass into the wide Chokhor Valley, checking into your lodge with the afternoon free to explore Jakar town.', places:['Yotong La Pass','Jakar Dzong'], stay:['Swiss Guest House','Yugharling Resort'] }
      ]},
      { day:5, title:'Bumthang Sacred Sites', blocks:[
        { heading:'Temple Circuit', text:'Visit Jambay Lhakhang, one of Bhutan\'s oldest temples built in 659 AD, Kurjey Lhakhang where Guru Rinpoche left a body imprint in rock, and Tamshing Lhakhang, known for its ancient murals.', places:['Jambay Lhakhang','Kurjey Lhakhang','Tamshing Lhakhang'], stay:['Swiss Guest House'] }
      ]},
      { day:6, title:'Farm Life in Bumthang', blocks:[
        { heading:'Cheese & Honey Farms', text:'Visit the Swiss-founded cheese factory and a local honey farm, with a walk through Ura or Tang village depending on season for a look at rural farmhouse life.', stay:['Swiss Guest House'] }
      ]},
      { day:7, title:'Bumthang to Trongsa to Punakha', blocks:[
        { heading:'Return Journey', distance:'Distance: 198 Km | Driving Time: 6 Hr', text:'A long but scenic drive back across Yotong La and Pele La toward Punakha, retracing the eastern route.', stay:['Drubchhu Resort'] }
      ]},
      { day:8, title:'Departure via Paro', blocks:[
        { heading:'Transfer to Airport', distance:'Distance: 145 Km | Driving Time: 3 Hr 30 Min', text:'Early departure to Paro International Airport for your onward flight.' }
      ]}
    ],
  },
  { id:6, type:'adventure', badge:'Adventure', title:'Druk Path Trek', desc:'A challenging 5-day high-altitude trek connecting Paro and Thimphu through alpine meadows.', img:'images/Paro-Taktsang-1.jpg', days:7, nights:6, people:'Up to 8', rating:4.7, reviews:33, price:1890, includes:['Certified Trek Guide','Trekking Gear','Camping & Meals','SDF & Permits'],
    overview:"The Druk Path Trek is Bhutan's most accessible high-altitude route, connecting Paro and Thimphu on foot through alpine forest and a chain of glacial lakes. Over six days you'll camp above 4,000m with views of Jomolhari on clear days, descending into Thimphu past the ruined dzong and hermitage of Phajoding.",
    highlights:['Jele Dzong','Jimilangtsho & Simkotra Lakes','Phajoding Monastery','Views of Jomolhari','High-Altitude Camping','Ta Dzong National Museum'],
    itinerary:[
      { day:1, title:'Arrive in Paro', blocks:[
        { heading:'Arrival & Acclimatize', text:'Welcomed on arrival, visit Ta Dzong (National Museum) and Rinpung Dzong before an early night ahead of the trek.', places:['Ta Dzong','Rinpung Dzong'], stay:['Tashi Namgay Resort'] }
      ]},
      { day:2, title:'Paro to Jele Dzong', blocks:[
        { heading:'Trek Begins', text:'Start behind Ta Dzong, climbing through blue pine forest to Jele Dzong, with views back over the Paro valley.', places:['Jele Dzong'], stay:['Camping – Jele Dzong'] }
      ]},
      { day:3, title:'Jele Dzong to Jangchulakha', blocks:[
        { heading:'Ridge Walk', text:'A ridge trail through rhododendron forest often used by yak herders, with Jomolhari visible on clear days.', stay:['Camping – Jangchulakha'] }
      ]},
      { day:4, title:'Jangchulakha to Jimilangtsho', blocks:[
        { heading:'Lake Country', text:'The trail passes yak-herding camps before reaching Jimilangtsho Lake, known locally for its giant trout.', places:['Jimilangtsho Lake'], stay:['Camping – Jimilangtsho'] }
      ]},
      { day:5, title:'Jimilangtsho to Simkotra Lake', blocks:[
        { heading:'Alpine Lakes', text:'A shorter day past Janye Tsho to Simkotra Lake, the highest camp of the trek.', places:['Simkotra Lake'], stay:['Camping – Simkotra'] }
      ]},
      { day:6, title:'Simkotra to Phajoding, Descend to Thimphu', blocks:[
        { heading:'Phajoding Monastery', text:'Descend to Phajoding, a 13th-century monastic complex overlooking the Thimphu valley, then continue down into the city.', places:['Phajoding Monastery'], stay:['City Hotel'] }
      ]},
      { day:7, title:'Departure', blocks:[
        { heading:'Transfer to Paro Airport', distance:'Distance: 54 Km | Driving Time: 1 Hr 30 Min', text:'Transfer to Paro International Airport for your onward flight.' }
      ]}
    ],
   }
];

const DESTINATIONS = [
  { name:'Paro', region:'West Bhutan', img:'images/Paro.jpg', count:'12 tours', big:true },
  { name:'Thimphu', region:'Capital City', img:'images/Thimpu-Bhutan.webp', count:'9 tours' },
  { name:'Punakha', region:'Central Bhutan', img:'images/Punakha-Valley.webp', count:'7 tours' },
  { name:'Bumthang', region:'Spiritual Heartland', img:'images/Bumthang-Dzong-.jpg', count:'6 tours', big:true },
  { name:'Phobjikha', region:'Black Crane Valley', img:'images/Phobjikha-Village-Bhutan.avif', count:'4 tours' },
  { name:'Haa Valley', region:'Remote West', img:'images/Haa.jpg', count:'3 tours' }
];

const CARS = [
  { type:'Economy', name:'Toyota Corolla', img:'images/2024-toyota-corolla-banner.avif', seats:'1–3 Seats', ac:'Full AC', driver:'Licensed Guide', price:65 },
  { type:'4WD / SUV', name:'Toyota Land Cruiser', img:'images/2024-toyota-land-cruiser.avif', seats:'1–5 Seats', ac:'Full AC', driver:'Expert Guide', price:110 },
  { type:'Minibus', name:'Hiace Minivan', img:'images/hiace bus.jpg', seats:'6–12 Seats', ac:'Full AC', driver:'Senior Guide', price:150 },
  { type:'Luxury', name:'Creta', img:'images/creta.png', seats:'1–4 Seats', ac:'Climate Control', driver:'Personal Guide', price:195 }
];

const REVIEWS = [
  { stars:5, text:"Our driver-guide Sonam was extraordinary — he didn't just show us Bhutan, he let us feel it. Every stop felt personal and unhurried.", name:'Amelia Richards', location:'London, UK', trip:'Paro & Thimphu · 5 Days', img:'https://randomuser.me/api/portraits/women/32.jpg' },
  { stars:5, text:'Ridge & Valley arranged everything flawlessly. The Thimphu Tshechu festival was beyond anything I could have imagined — life-changing.', name:'Marcus Chen', location:'Singapore', trip:'Festival Tour · 6 Days', img:'https://randomuser.me/api/portraits/men/45.jpg' },
  { stars:5, text:'The Jomolhari trek was challenging but the guides kept us safe and motivated every step of the way. Worth every penny.', name:'Sophie Müller', location:'Munich, Germany', trip:'Jomolhari Trek · 12 Days', img:'https://randomuser.me/api/portraits/women/68.jpg' },
  { stars:5, text:'As a solo traveler I felt completely safe and cared for. The farmhouse stays in Bumthang were my highlight — authentic and warm.', name:'Priya Mehta', location:'Mumbai, India', trip:'Bumthang Valley · 8 Days', img:'https://randomuser.me/api/portraits/women/44.jpg' },
  { stars:5, text:"Best travel investment I've ever made. Attention to detail — from room preferences to dietary needs — was remarkable.", name:"James O'Brien", location:'Boston, USA', trip:'Punakha Circuit · 6 Days', img:'https://randomuser.me/api/portraits/men/22.jpg' },
  { stars:5, text:'We came for a week and left wanting a month more. Ridge & Valley turned Bhutan from a dream into our most cherished memory.', name:'Yuki Tanaka', location:'Tokyo, Japan', trip:'Druk Path Trek · 7 Days', img:'https://randomuser.me/api/portraits/women/12.jpg' }
];

const EVENTS = [
  { date:'Aug 20–21', name:'Ura Matsutake Festival', loc:'Bumthang' },
  { date:'Sep 5', name:'Tour of the Dragon', loc:'National Highway' },
  { date:'Sep 21–23', name:'Thimphu Tshechu', loc:'Thimphu' },
  { date:'Sep 24–26', name:'Gangtey Tshechu', loc:'Phobjikha' },
  { date:'Oct 10–12', name:'Jambay Lhakhang Festival', loc:'Bumthang' }
];

/* ── HELPERS ─────────────────────────────────────────── */
function stars(n) {
  return Array.from({ length: Math.floor(n) }, () => '<i class="fa-solid fa-star"></i>').join('');
}
function fmt(n) { return n.toLocaleString('en-US'); }

/* Builds full Overview/Itinerary/Payment content for any tour.
   Uses the tour's own data if present, otherwise generates
   sensible defaults from its existing fields so every card works. */
function getTourContent(t) {
  return {
    gallery: t.gallery && t.gallery.length ? t.gallery : [{ img: t.img, tag: t.title }],
    overview: t.overview || t.desc,
    highlights: t.highlights || t.includes || [],
    itinerary: t.itinerary || [
      { day: 1, title: 'Arrival & Welcome', blocks: [
        { heading: 'Arrive & Transfer', text: 'Your guide and driver meet you on arrival and transfer you to your first stop.' }
      ]},
      { day: t.days, title: 'Departure', blocks: [
        { heading: 'End of Trip', text: 'Transfer to the airport for your onward flight.' }
      ]}
    ],
    payment: t.payment || {
      terms: ['The approval of tourists VISA is contingent on the full payment of the tour', 'Flight ticket payment is subject to the Ticketing Time Limit issued by the airlines'],
      cancellation: ['30 to 15 days prior to arrival – 20% of the total tour cost will be levied as cancellation fee', '14 to 7 days prior to arrival – 50% of the tour cost will be levied as cancellation fee', 'Less than a week prior to arrival – 100% cancellation charge will be levied as cancellation fee'],
      flightCancellation: 'Subject to the cancellation terms of the Airline.',
      reschedule: 'There are no charges for rescheduling your trip. However the minimum daily tariff, hotel rates, and airline charges are subject to change depending on your new travelling dates.'
    },
    includes: t.includes || [],
    excludes: t.excludes || ['Flights to and from Bhutan', 'Personal expense/shopping', 'Travel insurance', 'Tips for guide and driver']
  };
}

/* ── PRELOADER ───────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) pre.classList.add('gone');
  }, 2200);
});

/* ── HEADER SCROLL ───────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── BACK TO TOP ─────────────────────────────────────── */
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 500));
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── BURGER ──────────────────────────────────────────── */
const burger = document.getElementById('burger');
const mobOverlay = document.getElementById('mobOverlay');
const mobClose = document.getElementById('mobClose');
const openMob = () => { burger.classList.add('open'); mobOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeMob = () => { burger.classList.remove('open'); mobOverlay.classList.remove('open'); document.body.style.overflow = ''; };
burger.addEventListener('click', openMob);
mobClose.addEventListener('click', closeMob);
mobOverlay.addEventListener('click', e => { if (e.target === mobOverlay) closeMob(); });
document.querySelectorAll('.mob-links a, .mob-cta').forEach(a => a.addEventListener('click', closeMob));

/* ── HERO SLIDER — SMOOTH CROSSFADE ─────────────────── */
const slides = document.querySelectorAll('.hslide');
const dots   = document.querySelectorAll('.dot');
let cur = 0;
let sliderInt = null;
let transitioning = false;

function goSlide(i) {
  if (transitioning || i === cur) return;
  transitioning = true;

  const prev = cur;
  cur = i;

  slides[cur].classList.add('active');
  dots[cur].classList.add('active');

  slides[prev].classList.remove('active');
  dots[prev].classList.remove('active');

  setTimeout(() => { transitioning = false; }, 1650);
}

dots.forEach((d, i) => d.addEventListener('click', () => {
  clearInterval(sliderInt);
  goSlide(i);
  startSlider();
}));

function startSlider() {
  sliderInt = setInterval(() => goSlide((cur + 1) % slides.length), 6000);
}
startSlider();

/* ── COUNTER ─────────────────────────────────────────── */
let countersGone = false;
const heroObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !countersGone) {
    countersGone = true;
    setTimeout(() => {
      document.querySelectorAll('.hs-n').forEach(el => {
        const target = parseInt(el.dataset.target);
        const start = performance.now();
        const dur = 1800;
        (function update(now) {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target).toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(update);
          else el.textContent = target.toLocaleString('en-US');
        })(start);
      });
    }, 800);
  }
});
const heroSec = document.getElementById('home');
if (heroSec) heroObs.observe(heroSec);

/* ── RENDER TOURS ────────────────────────────────────── */
function renderTours(filter = 'all') {
  const grid = document.getElementById('toursGrid');
  if (!grid) return;
  const items = filter === 'all' ? TOURS : TOURS.filter(t => t.type === filter);
  grid.innerHTML = items.map(t => `
    <div class="tour-card fade-in" data-id="${t.id}">
      <div class="tc-img">
        <img src="${t.img}" alt="${t.title}" loading="lazy"/>
        <span class="tc-badge">${t.badge}</span>
        <button class="tc-fav" aria-label="Wishlist"><i class="fa-regular fa-heart"></i></button>
      </div>
      <div class="tc-body">
        <div class="tc-type">${t.type}</div>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
        <div class="tc-meta">
          <span><i class="fa-regular fa-calendar"></i> ${t.days}D / ${t.nights}N</span>
          <span><i class="fa-solid fa-users"></i> ${t.people}</span>
          <span><i class="fa-solid fa-star"></i> ${t.rating} (${t.reviews})</span>
        </div>
        <div class="tc-foot">
  <button class="tc-book full" data-id="${t.id}">View Details</button>
</div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.tc-fav').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.classList.toggle('liked');
      btn.querySelector('i').className = btn.classList.contains('liked') ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      showToast(btn.classList.contains('liked') ? 'Saved to wishlist' : 'Removed from wishlist');
    });
  });

  grid.querySelectorAll('.tc-book, .tour-card').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target.closest('.tc-fav')) return;
      const id = parseInt(el.dataset.id || el.closest('.tour-card')?.dataset.id);
      const tour = TOURS.find(t => t.id === id);
      if (tour) openTourModal(tour);
    });
  });
  observeFadeIns();
}

const tourFilters = document.getElementById('tourFilters');
if (tourFilters) {
  tourFilters.querySelectorAll('.fr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tourFilters.querySelectorAll('.fr-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTours(btn.dataset.f);
    });
  });
}
renderTours();

/* ── TOUR MODAL (full-screen, tabbed) ─────────────────── */
function openTourModal(tour) {
  const c = getTourContent(tour);
  let galleryIdx = 0;

  const includesHtml = c.includes.length
    ? `<ul class="mt-yes">${c.includes.map(i => `<li><i class="fa-solid fa-circle-check"></i> ${i}</li>`).join('')}</ul>`
    : '';
  const excludesHtml = c.excludes.length
    ? `<ul class="mt-no">${c.excludes.map(i => `<li><i class="fa-solid fa-circle-xmark"></i> ${i}</li>`).join('')}</ul>`
    : '';

  document.getElementById('modalBody').innerHTML = `
    <div class="mt-gallery">
      <img id="mtGalleryImg" src="${c.gallery[0].img}" alt="${tour.title}"/>
      <div class="mt-gallery-tag" id="mtGalleryTag">${c.gallery[0].tag}</div>
      ${c.gallery.length > 1 ? `
        <div class="mt-gallery-nav">
          <button id="mtPrev" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>
          <button id="mtNext" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>
        </div>` : ''}
    </div>

    <div class="mt-head">
      <div class="mt-type">${tour.type}</div>
      <h2>${tour.title}</h2>
      <div class="mt-meta">
        <span><i class="fa-regular fa-calendar"></i> ${tour.days} Days / ${tour.nights} Nights</span>
        <span><i class="fa-solid fa-users"></i> ${tour.people}</span>
        <span><i class="fa-solid fa-star"></i> ${tour.rating} (${tour.reviews} reviews)</span>
      </div>
    </div>

    <div class="mt-tabs">
      <button class="mt-tab active" data-tab="overview">Overview</button>
      <button class="mt-tab" data-tab="itinerary">Itinerary</button>
      <button class="mt-tab" data-tab="payment">Payment & Cancellation Policy</button>
    </div>

    <div class="mt-body">
      <div class="mt-main">

        <div class="mt-panel active" data-panel="overview">
          <h4>Tour Overview</h4>
          <p>${c.overview}</p>
          ${c.highlights.length ? `
            <h4>Tour Highlights</h4>
            <div class="mt-chips">${c.highlights.map(h => `<span>${h}</span>`).join('')}</div>
          ` : ''}
        </div>

        <div class="mt-panel" data-panel="itinerary">
          <h4>Daily Itinerary for ${tour.title} (${tour.days} Days)</h4>
          ${c.itinerary.map((d, i) => `
            <div class="mt-day ${i === 0 ? 'open' : ''}">
              <div class="mt-day-head">
                <span class="mt-day-num">${d.day}</span>
                <strong>Day ${d.day} — ${d.title}</strong>
                <i class="fa-solid fa-chevron-down"></i>
              </div>
              <div class="mt-day-body">
                <div class="mt-day-inner">
                  ${d.blocks.map(b => `
                    <p><strong>${b.heading}</strong></p>
                    ${b.distance ? `<p style="font-size:0.8rem;color:var(--muted)">${b.distance}</p>` : ''}
                    <p>${b.text}</p>
                    ${b.places ? `<div class="mt-label">Places & Attractions</div><div class="mt-chips">${b.places.map(p => `<span>${p}</span>`).join('')}</div>` : ''}
                    ${b.stay ? `<div class="mt-label">Accommodation Options</div><div class="mt-chips">${b.stay.map(s => `<span>${s}</span>`).join('')}</div>` : ''}
                  `).join('')}
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mt-panel" data-panel="payment">
          <h4>Payment Terms</h4>
          <ul>${c.payment.terms.map(t => `<li>${t}</li>`).join('')}</ul>
          <h4>Tour Cancellation and Refund Policy</h4>
          <ul>${c.payment.cancellation.map(t => `<li>${t}</li>`).join('')}</ul>
          <h4>Flight Ticket Cancellation and Refund Policy</h4>
          <p>${c.payment.flightCancellation}</p>
          <h4>Rescheduling Tour Dates</h4>
          <p>${c.payment.reschedule}</p>
        </div>

      </div>

      <aside class="mt-side">
  <div class="mt-side-img"><img src="${tour.img}" alt="${tour.title}"/></div>
  <a href="#contact" class="mt-book-btn" onclick="closeModal()">Book This Tour</a>

  ${c.includes.length ? `<h5>Included in this package</h5>${includesHtml}` : ''}
  ${c.excludes.length ? `<h5>Not included</h5>${excludesHtml}` : ''}
</aside>
    </div>
  `;

  /* Tabs */
  document.querySelectorAll('.mt-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mt-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.mt-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.querySelector(`.mt-panel[data-panel="${btn.dataset.tab}"]`).classList.add('active');
      document.getElementById('modalBody').scrollTo({ top: document.querySelector('.mt-tabs').offsetTop - 20, behavior: 'smooth' });
    });
  });

  /* Itinerary accordion */
  document.querySelectorAll('.mt-day-head').forEach(head => {
    head.addEventListener('click', () => head.closest('.mt-day').classList.toggle('open'));
  });

  /* Gallery prev/next */
  const galleryImg = document.getElementById('mtGalleryImg');
  const galleryTag = document.getElementById('mtGalleryTag');
  function showGallerySlide(i) {
    galleryIdx = (i + c.gallery.length) % c.gallery.length;
    galleryImg.src = c.gallery[galleryIdx].img;
    galleryTag.textContent = c.gallery[galleryIdx].tag;
  }
  document.getElementById('mtPrev')?.addEventListener('click', () => showGallerySlide(galleryIdx - 1));
  document.getElementById('mtNext')?.addEventListener('click', () => showGallerySlide(galleryIdx + 1));

  openModal();
}

/* ── RENDER DESTINATIONS ─────────────────────────────── */
function renderDestinations() {
  const grid = document.getElementById('destGrid');
  if (!grid) return;
  grid.innerHTML = DESTINATIONS.map(d => `
    <div class="dest-card ${d.big ? 'dest-card-big' : ''} fade-in">
      <img src="${d.img}" alt="${d.name}" loading="lazy"/>
      <div class="dest-veil"></div>
      <div class="dest-info">
        <div class="dest-region">${d.region}</div>
        <div class="dest-name">${d.name}</div>
        <div class="dest-count">${d.count}</div>
      </div>
    </div>
  `).join('');
  observeFadeIns();
}
renderDestinations();

/* ── RENDER CARS ─────────────────────────────────────── */
function renderCars() {
  const grid = document.getElementById('carsGrid');
  if (!grid) return;
  grid.innerHTML = CARS.map(c => `
    <div class="car-card fade-in">
      <div class="car-img"><img src="${c.img}" alt="${c.name}" loading="lazy"/></div>
      <div class="car-body">
        <div class="car-label">${c.type}</div>
        <h3>${c.name}</h3>
        <div class="car-specs">
          <span class="spec"><i class="fa-solid fa-users"></i> ${c.seats}</span>
          <span class="spec"><i class="fa-solid fa-wind"></i> ${c.ac}</span>
          <span class="spec"><i class="fa-solid fa-id-badge"></i> ${c.driver}</span>
        </div>
        <div class="car-foot">
          <div class="car-price"><small>From / day</small><strong>US$ ${c.price}</strong></div>
          <button class="car-book" onclick="event.stopPropagation();document.getElementById('contact').scrollIntoView({behavior:'smooth'})">Book</button>
        </div>
      </div>
    </div>
  `).join('');
  observeFadeIns();
}
renderCars();

/* ── RENDER REVIEWS ──────────────────────────────────── */
function renderReviews() {
  const wrap = document.getElementById('reviewsWrap');
  if (!wrap) return;
  wrap.innerHTML = REVIEWS.map(r => `
    <div class="rev-card fade-in">
      <div class="rev-stars">${stars(r.stars)}</div>
      <p class="rev-text">"${r.text}"</p>
      <div class="rev-author">
        <img src="${r.img}" alt="${r.name}" loading="lazy"/>
        <div>
          <div class="rev-name">${r.name}</div>
          <div class="rev-trip">${r.location} · ${r.trip}</div>
        </div>
      </div>
    </div>
  `).join('');
  observeFadeIns();
}
renderReviews();

/* ── RENDER EVENTS ───────────────────────────────────── */
function renderEvents() {
  const row = document.getElementById('eventsRow');
  if (!row) return;
  row.innerHTML = EVENTS.map(e => `
    <div class="ev-card fade-in">
      <div class="ev-date">${e.date}</div>
      <div class="ev-name">${e.name}</div>
      <div class="ev-loc"><i class="fa-solid fa-location-dot"></i> ${e.loc}</div>
    </div>
  `).join('');
  row.querySelectorAll('.ev-card').forEach(c => c.addEventListener('click', () => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })));
  observeFadeIns();
}
renderEvents();

/* ── MODAL ───────────────────────────────────────────── */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
function openModal() { modalOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal() { modalOverlay.classList.remove('open'); document.body.style.overflow = ''; }
window.closeModal = closeModal;
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── CONTACT FORM ────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…'; btn.disabled = true;

    const formData = new FormData(contactForm);

    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        document.getElementById('cfMsg').textContent = '✓ Message sent! We\'ll reply within 24 hours.';
        contactForm.reset();
      } else {
        document.getElementById('cfMsg').textContent = '✗ Something went wrong. Please try again.';
      }
    } catch (err) {
      document.getElementById('cfMsg').textContent = '✗ Something went wrong. Please try again.';
    }

    btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
    btn.disabled = false;
    setTimeout(() => document.getElementById('cfMsg').textContent = '', 6000);
  });
}

/* ── TOAST ───────────────────────────────────────────── */
function showToast(msg) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  t.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(14px);background:#111;color:#fff;padding:12px 26px;border-radius:999px;font-size:0.82rem;font-weight:500;z-index:9999;opacity:0;box-shadow:0 6px 24px rgba(0,0,0,0.2);transition:all 0.3s ease;white-space:nowrap;font-family:Outfit,system-ui,sans-serif;';
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; });
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(14px)'; setTimeout(() => t.remove(), 350); }, 2800);
}

/* ── SMOOTH SCROLL ───────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── FADE OBSERVER ───────────────────────────────────── */
function observeFadeIns() {
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); o.unobserve(entry.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.fade-in:not(.observed)').forEach((el, i) => {
    el.classList.add('observed');
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    obs.observe(el);
  });
}

document.querySelectorAll('.trust-item, .sv-card, .cgi-row').forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${i * 60}ms`;
});
observeFadeIns();
setTimeout(observeFadeIns, 100);

/* ── DATE MIN ────────────────────────────────────────── */
const today = new Date().toISOString().split('T')[0];
document.querySelectorAll('input[type="date"]').forEach(inp => inp.setAttribute('min', today));

console.log('Ridge & Valley — Bhutan Travel loaded ✓');

/* ═══════════════════════════════════════════════════
   AUTH SYSTEM
════════════════════════════════════════════════════ */
(function () {
  const USERS_KEY = 'rnv_users';
  const SESSION_KEY = 'rnv_session';

  function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  }
  function saveUsers(u) {
    localStorage.setItem(USERS_KEY, JSON.stringify(u));
  }
  function getSession() {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
  }
  function saveSession(user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  const trigger    = document.getElementById('loginTrigger');
  const popup      = document.getElementById('loginPopup');
  const btnLabel   = document.getElementById('loginBtnLabel');
  const status     = document.getElementById('lpStatus');

  const panelAuth     = document.getElementById('panel-auth');
  const panelLoggedin = document.getElementById('panel-loggedin');
  const panelSignin   = document.getElementById('panel-signin');
  const panelSignup   = document.getElementById('panel-signup');
  const panelForgot   = document.getElementById('panel-forgot');

  function showStatus(msg, type) {
    status.textContent = msg;
    status.className = 'lp-status ' + type;
    if (type === 'success') setTimeout(() => { status.textContent = ''; }, 4000);
  }
  function clearStatus() { status.textContent = ''; status.className = 'lp-status'; }

  function setErr(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
    if (msg) {
      const input = el && el.previousElementSibling;
      if (input && input.tagName === 'INPUT') input.classList.add('error');
    }
  }
  function clearErr(id) {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
    const input = el && el.previousElementSibling;
    if (input && input.tagName === 'INPUT') input.classList.remove('error');
  }

  function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

  function initials(name) {
    return name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  function applySession(user) {
    if (user) {
      btnLabel.textContent = user.name.split(' ')[0];
      document.getElementById('lpName').textContent  = user.name;
      document.getElementById('lpEmail').textContent = user.email;
      document.getElementById('lpAvatar').textContent = initials(user.name);
      panelAuth.style.display     = 'none';
      panelLoggedin.style.display = 'block';
    } else {
      btnLabel.textContent = 'Login';
      panelAuth.style.display     = 'block';
      panelLoggedin.style.display = 'none';
    }
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    popup.classList.toggle('open');
    clearStatus();
  });
  document.addEventListener('click', (e) => {
    if (!popup.contains(e.target) && e.target !== trigger) {
      popup.classList.remove('open');
    }
  });

  document.querySelectorAll('.lp-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lp-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      panelSignin.style.display = tab === 'signin' ? 'block' : 'none';
      panelSignup.style.display = tab === 'signup' ? 'block' : 'none';
      panelForgot.style.display = 'none';
      clearStatus();
    });
  });

  document.querySelectorAll('[data-switch]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const target = a.dataset.switch;
      document.querySelectorAll('.lp-tab').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === target);
      });
      panelSignin.style.display = target === 'signin' ? 'block' : 'none';
      panelSignup.style.display = target === 'signup' ? 'block' : 'none';
      panelForgot.style.display = 'none';
      clearStatus();
    });
  });

  document.querySelectorAll('.lp-eye').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = document.getElementById(btn.dataset.target);
      const icon = btn.querySelector('i');
      if (inp.type === 'password') {
        inp.type = 'text';
        icon.className = 'fa-solid fa-eye-slash';
      } else {
        inp.type = 'password';
        icon.className = 'fa-solid fa-eye';
      }
    });
  });

  const suPw  = document.getElementById('su-password');
  const bar   = document.getElementById('su-strength-bar');
  suPw && suPw.addEventListener('input', () => {
    const v = suPw.value;
    let score = 0;
    if (v.length >= 6)  score++;
    if (v.length >= 10) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^a-zA-Z0-9]/.test(v)) score++;
    const pct   = (score / 5) * 100;
    const color = score <= 1 ? '#e53935' : score <= 3 ? '#fb8c00' : '#2e7d52';
    bar.style.width      = pct + '%';
    bar.style.background = color;
  });

  document.getElementById('siSubmit').addEventListener('click', () => {
    clearErr('si-email-err'); clearErr('si-pw-err'); clearStatus();
    const email = document.getElementById('si-email').value.trim();
    const pw    = document.getElementById('si-password').value;
    let ok = true;

    if (!email)               { setErr('si-email-err', 'Email is required'); ok = false; }
    else if (!validateEmail(email)) { setErr('si-email-err', 'Enter a valid email'); ok = false; }
    if (!pw)                  { setErr('si-pw-err', 'Password is required'); ok = false; }
    if (!ok) return;

    const users = getUsers();
    const user  = users[email];
    if (!user)            { setErr('si-email-err', 'No account found with this email'); return; }
    if (user.pw !== btoa(pw)) { setErr('si-pw-err', 'Incorrect password'); return; }

    saveSession({ name: user.name, email });
    applySession({ name: user.name, email });
    showStatus('Welcome back, ' + user.name.split(' ')[0] + '!', 'success');
    setTimeout(() => popup.classList.remove('open'), 1800);
  });

  document.getElementById('suSubmit').addEventListener('click', () => {
    clearErr('su-name-err'); clearErr('su-email-err'); clearErr('su-pw-err'); clearStatus();
    const name  = document.getElementById('su-name').value.trim();
    const email = document.getElementById('su-email').value.trim();
    const pw    = document.getElementById('su-password').value;
    let ok = true;

    if (!name)                { setErr('su-name-err', 'Full name is required'); ok = false; }
    if (!email)               { setErr('su-email-err', 'Email is required'); ok = false; }
    else if (!validateEmail(email)) { setErr('su-email-err', 'Enter a valid email'); ok = false; }
    if (!pw)                  { setErr('su-pw-err', 'Password is required'); ok = false; }
    else if (pw.length < 6)   { setErr('su-pw-err', 'Minimum 6 characters'); ok = false; }
    if (!ok) return;

    const users = getUsers();
    if (users[email]) { setErr('su-email-err', 'Account already exists, sign in instead'); return; }

    users[email] = { name, pw: btoa(pw) };
    saveUsers(users);
    saveSession({ name, email });
    applySession({ name, email });
    showStatus('Account created! Welcome, ' + name.split(' ')[0] + '!', 'success');
    setTimeout(() => popup.classList.remove('open'), 1800);
  });

  document.getElementById('forgotLink').addEventListener('click', (e) => {
    e.preventDefault();
    panelSignin.style.display = 'none';
    panelForgot.style.display = 'block';
    clearStatus();
  });
  document.getElementById('backToSignin').addEventListener('click', (e) => {
    e.preventDefault();
    panelForgot.style.display = 'none';
    panelSignin.style.display = 'block';
    clearStatus();
  });
  document.getElementById('fpSubmit').addEventListener('click', () => {
    clearErr('fp-err'); clearStatus();
    const email = document.getElementById('fp-email').value.trim();
    if (!email)               { setErr('fp-err', 'Email is required'); return; }
    if (!validateEmail(email)){ setErr('fp-err', 'Enter a valid email'); return; }
    const users = getUsers();
    if (!users[email]) { setErr('fp-err', 'No account found with this email'); return; }
    showStatus('Reset link sent to ' + email, 'success');
    setTimeout(() => {
      panelForgot.style.display = 'none';
      panelSignin.style.display = 'block';
    }, 2500);
  });

  function facebookLogin(btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Connecting...';
    setTimeout(() => {
      const fbUser = {
        name:  'Bhutan Traveler',
        email: 'fb_user_' + Date.now() + '@facebook.com'
      };
      const users = getUsers();
      if (!users[fbUser.email]) {
        users[fbUser.email] = { name: fbUser.name, pw: btoa('fb_oauth') };
        saveUsers(users);
      }
      saveSession(fbUser);
      applySession(fbUser);
      showStatus('Signed in with Facebook!', 'success');
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-brands fa-facebook-f"></i> Continue with Facebook';
      setTimeout(() => popup.classList.remove('open'), 1800);
    }, 1800);
  }
  document.getElementById('fbSignin').addEventListener('click', function () { facebookLogin(this); });
  document.getElementById('fbSignup').addEventListener('click', function () { facebookLogin(this); });

  document.getElementById('lpLogout').addEventListener('click', () => {
    clearSession();
    applySession(null);
    showStatus('Signed out successfully.', 'success');
    setTimeout(() => popup.classList.remove('open'), 1500);
  });

  applySession(getSession());
})();