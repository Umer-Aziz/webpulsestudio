// Each entry pairs one of the original Explore links with a fictional design brief.
export type Project = {
  name: string;
  sector: string;
  alt: string;
  src: string;
};

const projects = {
  merefold: {
    name: "Merefold Architects",
    sector: "Architecture",
    src: "/studio/leeds.webp",
    alt: "A courtyard house, selected building projects and the Leeds architecture studio’s process.",
  },
  rivet: {
    name: "Rivet/09",
    sector: "Engineering",
    src: "/studio/sheffield.webp",
    alt: "Engineering site with a precision turbine, machining capabilities and a Sheffield workshop.",
  },
  vellune: {
    name: "Vellune",
    sector: "Fashion",
    src: "/studio/bradford.webp",
    alt: "A winter fashion collection with an overlapping mobile coat page, colour swatches and sizes.",
  },
  yewCourt: {
    name: "The Yew Court",
    sector: "Hospitality",
    src: "/studio/york.webp",
    alt: "York hotel site with a garden view, availability search, rooms and afternoon tea.",
  },
  northwell: {
    name: "Northwell",
    sector: "Plumbing",
    src: "/studio/plumbers.webp",
    alt: "Northwell’s plumbing and heating website with a postcode search, service selection and local team.",
  },
  cinderFig: {
    name: "Cinder Fig",
    sector: "Dining",
    src: "/studio/restaurant.webp",
    alt: "A wood-fired restaurant’s menu, open kitchen and table reservations.",
  },
  lumaVale: {
    name: "Luma Vale Dental",
    sector: "Dentistry",
    src: "/studio/dentists.webp",
    alt: "Dental treatments, clear aligners, the practice team and new patient booking.",
  },
  crumbolt: {
    name: "Crumbolt Coffee",
    sector: "Independent café",
    src: "/studio/seo.webp",
    alt: "A coffee shop with fresh roasts, a café map and directions.",
  },
  kyntr: {
    name: "Kyntr",
    sector: "Sportswear",
    src: "/studio/care.webp",
    alt: "Running apparel shop with a race collection and mobile shoe selector.",
  },
  orra: {
    name: "Orra Works",
    sector: "Furniture",
    src: "/studio/planning.webp",
    alt: "Furniture catalogue with a walnut lounge chair, finish options and workshop photography.",
  },
} satisfies Record<string, Project>;

type ProjectName = keyof typeof projects;
export type Note = [title: string, body: string];

export type Feature = {
  kind: "city" | "guide";
  category: string;
  title: [string, string];
  intro: string;
  gallery: [ProjectName, ProjectName, ProjectName];
  heading: string;
  lead: string;
  notes: Note[];
  related: string[];
};

const features: Record<string, Feature> = {
  "web-design-leeds": {
    kind: "city",
    category: "West Yorkshire",
    title: ["Web design", "in Leeds"],
    intro:
      "Our Leeds-based web design studio builds bespoke websites for local businesses, creative teams and professional firms. Show your work and make it easy for clients to enquire.",
    gallery: ["merefold", "lumaVale", "crumbolt"],
    heading: "Show what goes into the work.",
    lead: "Imagine a Leeds architecture practice with a portfolio of beautiful houses. A prospective client also wants to know what the practice could do with their own terrace.",
    notes: [
      [
        "Lead with the right project",
        "A homeowner planning an extension in Chapel Allerton should be able to go straight to residential work. We’d group projects by property type and show the original floor plan alongside the finished space.",
      ],
      [
        "Explain the decisions",
        "Pair each photograph with a short account of the brief, the constraints and the design choice. A courtyard that brought daylight into a narrow plan tells a stronger story than a list of services.",
      ],
      [
        "Turn interest into a brief",
        "Carry the project name into the enquiry form. Ask for the property postcode, the change the owner has in mind and a rough timescale. That gives the practice a useful starting point for a first call.",
      ],
    ],
    related: ["web-design-sheffield", "web-design-bradford", "web-design-york"],
  },
  "web-design-sheffield": {
    kind: "city",
    category: "South Yorkshire",
    title: ["Web design", "in Sheffield"],
    intro:
      "We provide bespoke web design for Sheffield businesses, from makers and engineers to specialist service teams that need to explain their work and receive quote requests.",
    gallery: ["rivet", "northwell", "kyntr"],
    heading: "From a drawing to a quote.",
    lead: "Consider a Sheffield machine shop. A buyer arrives with a drawing and a deadline. They need to know whether the shop can make the part before they pick up the phone.",
    notes: [
      [
        "Make capabilities easy to compare",
        "Give each process its own page. Put the materials, working dimensions and typical batch sizes in a readable table that a buyer can check on a phone.",
      ],
      [
        "Put the detail in the photograph",
        "A close view of a finished part can show the surface a buyer cares about. Add a caption explaining the material, process and inspection method, using information the workshop has approved.",
      ],
      [
        "Ask for the details that affect price",
        "Start with material, quantity and target delivery date. Offer a separate route for drawings and explain how a buyer can arrange a confidential discussion before sharing files.",
      ],
    ],
    related: ["web-design-leeds", "web-design-bradford", "web-design-york"],
  },
  "web-design-bradford": {
    kind: "city",
    category: "West Yorkshire",
    title: ["Web design", "in Bradford"],
    intro:
      "We provide website design for Bradford businesses and independent brands, with mobile-friendly pages, clear product or service information and easy ways to buy or enquire.",
    gallery: ["vellune", "orra", "kyntr"],
    heading: "Bring the texture of a shop online.",
    lead: "For a Bradford clothing label, a customer looking at a coat needs to judge the weight of the fabric, the fit and the colour from a small screen.",
    notes: [
      [
        "Pair the look with the detail",
        "Start with the coat being worn, then show a close-up of the weave and the inside finish. Keep colour names and lighting consistent across the whole collection.",
      ],
      [
        "Answer the fit question",
        "Place garment measurements, a short fit note and the model’s size beside the size selector. Show unavailable combinations before a customer tries to add one to their bag.",
      ],
      [
        "Give trade buyers their own route",
        "Keep single-item checkout simple. A separate stockist enquiry can collect shop location, product range and expected order size without adding any steps for retail shoppers.",
      ],
    ],
    related: ["web-design-york", "web-design-sheffield", "web-design-leeds"],
  },
  "web-design-york": {
    kind: "city",
    category: "North Yorkshire",
    title: ["Web design", "in York"],
    intro:
      "We provide web design for York hotels, restaurants and independent businesses, with clear visitor information, mobile-friendly pages and direct booking journeys.",
    gallery: ["yewCourt", "cinderFig", "crumbolt"],
    heading: "Make the stay easy to picture.",
    lead: "Take a small townhouse hotel in York. Guests comparing rooms might care as much about stairs, parking and the walk from the station as they do about the view.",
    notes: [
      [
        "Give each room its own story",
        "Show a wide photograph, then details such as the window, bathroom and workspace. Put bed size, floor level and accessibility information beside the photographs.",
      ],
      [
        "Keep the guest’s dates",
        "Pass selected dates and guest numbers through to the booking system where it supports this. If a room is unavailable, make it easy to check another room or date.",
      ],
      [
        "Plan the last few minutes of the trip",
        "Add an entrance photograph, arrival instructions and a clear map link. Keep parking arrangements, check-in hours and late arrival contact details together.",
      ],
    ],
    related: [
      "web-design-bradford",
      "web-design-leeds",
      "web-design-sheffield",
    ],
  },
  "websites-for-plumbers": {
    kind: "guide",
    category: "Trade websites",
    title: ["Websites for", "plumbers"],
    intro:
      "Our website design for plumbers helps homeowners make urgent calls or compare planned work, with clear service areas, contact buttons and quote enquiries.",
    gallery: ["northwell", "rivet", "crumbolt"],
    heading: "Test the path to a call.",
    lead: "Open your homepage on a phone. Imagine a customer standing in their kitchen with one hand free. Can they tell whether you cover their street and when you can help?",
    notes: [
      [
        "Make the phone number tappable",
        "Put a call button near the top. Tap it on a real phone and check that the dialler opens with the correct number.",
      ],
      [
        "State exactly when you take calls",
        "List your working hours and say what happens after hours. Only advertise an emergency line when somebody actually answers it.",
      ],
      [
        "Show the area you cover",
        "Name the towns or postcodes you serve beside the contact details. If call-out charges vary by area, explain how customers can check the cost.",
      ],
      [
        "Separate planned jobs from urgent calls",
        "Give installations and refurbishments a short quote form. Ask for the postcode, type of work and preferred dates, with an optional photo of the space.",
      ],
    ],
    related: ["local-seo", "website-maintenance", "website-planning-guide"],
  },
  "websites-for-restaurants": {
    kind: "guide",
    category: "Hospitality",
    title: ["Restaurant", "web design"],
    intro:
      "Our restaurant website design puts menus, opening hours and table reservations within easy reach on a phone, helping diners decide where to eat.",
    gallery: ["cinderFig", "yewCourt", "crumbolt"],
    heading: "Follow a diner to their table.",
    lead: "Try booking for four this Friday evening. Start on the homepage and use just your phone, as a guest might on the way home.",
    notes: [
      [
        "Show the current menu as text",
        "Make dishes and prices readable without downloading a PDF. Identify lunch and evening menus clearly, and give guests a direct way to ask about ingredients.",
      ],
      [
        "Distinguish kitchen and venue hours",
        "Show when food service ends as well as when the doors close. Add exceptions for holidays and private events where guests check the hours.",
      ],
      [
        "Test a fully booked evening",
        "Try an unavailable time in the reservation system. Offer nearby times, another date or a phone number for larger groups.",
      ],
      [
        "Check the confirmation",
        "Make sure it shows the date, time, party size and address. Include a way to change the booking without starting again.",
      ],
    ],
    related: ["local-seo", "web-design-york", "website-planning-guide"],
  },
  "websites-for-dentists": {
    kind: "guide",
    category: "Dental practices",
    title: ["Dental", "website design"],
    intro:
      "Our dental website design helps prospective patients understand treatments, meet the practice team and request appointments through accessible enquiry forms.",
    gallery: ["lumaVale", "merefold", "orra"],
    heading: "Walk through a first visit.",
    lead: "Someone considering a new practice may have a simple question before they’re ready to book. Check what they can learn without having to call reception.",
    notes: [
      [
        "Explain who can book",
        "Say whether the practice is accepting new patients and which appointment types are available. Give existing patients a clearly marked route of their own.",
      ],
      [
        "Introduce the team",
        "Use current staff photographs and describe who handles a first appointment. Include an entrance photo and practical details about step-free access.",
      ],
      [
        "Make fees easy to find",
        "Explain what a first appointment includes and where a patient can find the latest fee list. Assign someone to update both pages when prices change.",
      ],
      [
        "Check the enquiry handoff",
        "Keep the general enquiry form to contact details and preferred times. Direct clinical questions to the practice’s designated channel and explain when reception will respond.",
      ],
    ],
    related: ["local-seo", "website-planning-guide", "website-maintenance"],
  },
  "local-seo": {
    kind: "guide",
    category: "Local search",
    title: ["Local SEO", "services"],
    intro:
      "Our local SEO services help nearby customers discover your business through accurate listings, useful service pages and Google Business Profile guidance.",
    gallery: ["crumbolt", "northwell", "yewCourt"],
    heading: "Check the route to your door.",
    lead: "Use a café as a test case. A visitor looking for coffee on a Sunday needs to know which entrance to use and whether the café will still be open when they arrive.",
    notes: [
      [
        "Compare the details people see",
        "Read the business name, address, phone number and hours on your site and public listings side by side. Correct conflicting information, including weekend hours.",
      ],
      [
        "Describe the location precisely",
        "Include the neighbourhood, a nearby landmark and any unusual access instructions. If you travel to customers, explain your service area instead.",
      ],
      [
        "Try the directions link",
        "Open it on your phone and check the destination pin. For a shared building, an entrance photograph can help visitors find the right door.",
      ],
      [
        "Measure actions you can use",
        "Choose a useful signal such as calls, completed enquiries or requests for directions. Review it alongside the queries that brought people to your pages.",
      ],
    ],
    related: [
      "websites-for-restaurants",
      "websites-for-plumbers",
      "websites-for-dentists",
    ],
  },
  "website-maintenance": {
    kind: "guide",
    category: "Website care",
    title: ["Website", "maintenance"],
    intro:
      "Our website maintenance services support your site after launch with monthly care from £149. Use this checklist to spot outdated content and broken enquiry journeys.",
    gallery: ["kyntr", "vellune", "lumaVale"],
    heading: "Run a monthly site check.",
    lead: "A shop can look fine while a size selector or delivery option has stopped working. Pick one complete customer journey and test it from beginning to end.",
    notes: [
      [
        "Check the busiest customer journey",
        "Run a test enquiry or use the shop’s test checkout. Confirm that the right person receives the message and that the customer sees the next step.",
      ],
      [
        "Review the recovery plan",
        "Confirm who owns the backups and when a restore was last tested on a separate copy. Record the contact to use if the live site goes down.",
      ],
      [
        "Review changes before release",
        "Check new updates on a preview first. Revisit the mobile menu, checkout and enquiry form after the changes go live.",
      ],
      [
        "Retire last month’s offers",
        "Review seasonal banners, prices and delivery estimates. Open each prominent link and remove promotions that have ended.",
      ],
    ],
    related: ["website-planning-guide", "local-seo", "websites-for-plumbers"],
  },
  "website-planning-guide": {
    kind: "guide",
    category: "Planning guide",
    title: ["Website", "planning guide"],
    intro:
      "Turn the ideas in your head into a small business website brief a designer can quote from. Work through five decisions, then share the checklist with your team.",
    gallery: ["orra", "merefold", "vellune"],
    heading: "Write a brief you can use.",
    lead: "Start with one customer and one decision. A furniture maker, for example, might want a buyer to request a timber sample before ordering a made-to-measure table.",
    notes: [
      [
        "Choose the most important action",
        "Complete this sentence in plain English. “When someone visits our website, the first thing we want them to do is …” Pick one answer.",
      ],
      [
        "List the questions that come first",
        "For a bespoke table these might concern dimensions, finishes and delivery. Give each answer a home on the product page or in a short guide.",
      ],
      [
        "Gather the evidence",
        "Choose a finished project, a close-up and a photograph that shows scale. Note who can approve each image and supply the missing information.",
      ],
      [
        "Decide who handles enquiries",
        "Identify the inbox, the person responsible and what they need to know. Write the confirmation message a customer should receive.",
      ],
      [
        "Set a first release date",
        "List the pages you need on day one, the available budget and who signs off. Move anything that can wait to a separate list.",
      ],
    ],
    related: [
      "websites-for-plumbers",
      "websites-for-restaurants",
      "websites-for-dentists",
      "local-seo",
      "website-maintenance",
    ],
  },
};

export function featureFor(slug: string): Feature | undefined {
  return Object.hasOwn(features, slug) ? features[slug] : undefined;
}

export function projectFor(name: ProjectName): Project {
  return projects[name];
}
