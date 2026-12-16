import { searchGuides } from "./search-guides";
import type { Locale } from "@/lib/site";

type Pair = [string, string];
export type Article = { title: Pair; intro: Pair; sections: [Pair, Pair][] };
export const pick = (pair: Pair, locale: Locale) =>
  pair[locale === "en" ? 0 : 1];

export const pages: Record<string, Article> = {
  ...searchGuides,
  opportunities: {
    title: ["Opportunity information", "Opportunities ki jaankari"],
    intro: [
      "Read the role, the terms and the selection process before you share your details.",
      "Apni details dene se pehle role, shartein aur selection ka process samjhein.",
    ],
    sections: [
      [
        ["What to look for", "Role mein kya dekhein"],
        [
          "A listing should name the operator, duties, working hours, location and whether the role is employment or contract work. Read the compensation terms before deciding.",
          "Listing mein operator, zimmedari, timing, jagah aur employee ya contractor ka status dekhein. Faisla karne se pehle payment ki shartein padhein.",
        ],
      ],
      [
        ["Who can enquire?", "Enquiry kaun kar sakta hai?"],
        [
          "Adults aged 18 and over may enquire when intake is open. An enquiry is a request for information and carries no promise of placement.",
          "Intake khulne par 18 saal ya usse zyada umar ke log sawaal bhej sakte hain. Enquiry se placement ki guarantee nahi milti.",
        ],
      ],
    ],
  },
  "companionship-information": {
    title: ["Adult companionship", "Adult companionship samjhein"],
    intro: [
      "Company can be as simple as talking over coffee or visiting an exhibition together. Both adults get a say in what that time looks like.",
      "Coffee par baat karna ya saath exhibition dekhna companionship ho sakta hai. Dono log milkar tay karte hain ki woh samay kaise bitana hai.",
    ],
    sections: [
      [
        ["Agree on the occasion", "Pehle plan tay karein"],
        [
          "Discuss the activity, place and time. Ask before including someone else or taking a photograph.",
          "Kya karna hai, kahaan milna hai aur kitni der ke liye, pehle baat karein. Kisi aur ko bulaane ya photo lene se pehle poochhein.",
        ],
      ],
      [
        ["Leave room to change plans", "Plan badalne ki jagah rakhein"],
        [
          "Someone can change their mind at any point. Respect a request to leave, end a conversation or keep contact details private.",
          "Koi bhi kisi waqt apna mann badal sakta hai. Jaane, baat khatam karne ya contact details private rakhne ke faisle ka samman karein.",
        ],
      ],
    ],
  },
  "how-it-works": {
    title: ["How an enquiry works", "Enquiry kaise hoti hai"],
    intro: [
      "Start with the published opportunity details. Decide what you need to know before making contact.",
      "Opportunity ki details se shuru karein. Contact karne se pehle apne sawaal soch lein.",
    ],
    sections: [
      [
        ["Read the role", "Role padhein"],
        [
          "Check availability and eligibility on the Opportunities page. Only dated, current openings belong there.",
          "Opportunities page par availability aur eligibility dekhein. Har current opening ki ek date hoti hai.",
        ],
      ],
      [
        ["Choose how to hear back", "Jawab ka zariya chunein"],
        [
          "When enquiries are open, choose email or phone and give permission for a reply. A reviewer uses that channel to follow up.",
          "Enquiry khuli ho toh email ya phone chunein aur jawab ke liye permission dein. Reviewer usi zariye se contact karega.",
        ],
      ],
    ],
  },
  eligibility: {
    title: ["Eligibility", "Kaun eligible hai"],
    intro: [
      "You must be 18 or older to send an opportunity enquiry.",
      "Opportunity enquiry bhejne ke liye aapki umar kam se kam 18 saal honi chahiye.",
    ],
    sections: [
      [
        ["Before you apply", "Apply karne se pehle"],
        [
          "Check the location, time commitment and responsibilities for the role. The initial enquiry asks only for your age confirmation, city, state and chosen contact details alongside your name.",
          "Role ki jagah, timing aur zimmedari dekhein. Pehli enquiry mein naam, 18+ confirmation, city, state aur aapke chune hue contact ki details chahiye.",
        ],
      ],
    ],
  },
  "safety-and-consent": {
    title: ["Safety & consent", "Safety aur consent"],
    intro: [
      "A yes applies to the activity you discussed. Either person can change their mind.",
      "Haan usi baat ke liye hoti hai jo tay hui thi. Dono mein se koi bhi apna faisla badal sakta hai.",
    ],
    sections: [
      [
        ["Set your boundaries", "Apni boundaries tay karein"],
        [
          "Keep your address, documents and private photographs to yourself. Ask before sharing anyone’s contact details or pictures.",
          "Apna ghar ka pata, documents aur private photos apne paas rakhein. Kisi ki details ya tasveer share karne se pehle permission lein.",
        ],
      ],
      [
        ["Report a concern", "Dikkat batayein"],
        [
          "Use the complaints page to flag pressure, harassment or a misleading listing. Include the page address so it can be located.",
          "Pressure, harassment ya galat listing ke baare mein complaints page se batayein. Page ka link dein taaki use dhoonda ja sake.",
        ],
      ],
    ],
  },
  privacy: {
    title: ["Privacy", "Aapki privacy"],
    intro: [
      "You can read NOIR without creating an account.",
      "NOIR padhne ke liye account banana zaroori nahi hai.",
    ],
    sections: [
      [
        ["When you enquire", "Enquiry bhejne par"],
        [
          "The website has no application form. If you email the operator, your email provider and the recipient process the message. Keep identity documents and private photographs out of it.",
          "Is website par application form nahi hai. Operator ko email karne par aapka email provider aur recipient message process karte hain. ID aur private photos na bhejein.",
        ],
      ],
      [
        ["Withdrawal and deletion", "Consent hatana aur data delete karna"],
        [
          "Use the contact page and the same contact channel you supplied to request withdrawal or deletion. The site uses no advertising cookies.",
          "Consent hataane ya details delete karwaane ke liye contact page aur apna pehle wala contact channel use karein. Site advertising cookies use nahi karti.",
        ],
      ],
    ],
  },
  about: {
    title: ["About NOIR", "NOIR ke baare mein"],
    intro: [
      "NOIR is an adult-only guide to companionship and opportunity enquiries in India.",
      "NOIR India mein adults ke liye companionship aur opportunity enquiries ki guide hai.",
    ],
    sections: [
      [
        ["The editorial photographs", "Tasveeron ke baare mein"],
        [
          "These photographs were supplied for the NOIR editorial design. Their use illustrates the publication and does not identify anyone as a client, applicant or staff member.",
          "Yeh tasveerein NOIR ke editorial design ke liye di gayi hain. Inka istemaal kisi ko client, applicant ya staff ke roop mein pesh nahi karta.",
        ],
      ],
    ],
  },
  terms: {
    title: ["Terms of use", "Istemaal ki shartein"],
    intro: [
      "NOIR publishes information for readers aged 18 and over.",
      "NOIR 18 saal aur usse zyada umar ke readers ke liye jaankari publish karta hai.",
    ],
    sections: [
      [
        ["Using this website", "Website ka istemaal"],
        [
          "Use the site to read information or send an enquiry. Bookings, payments and introductions are outside its scope. Do not submit another person’s details without permission.",
          "Jaankari padhne ya enquiry bhejne ke liye site use karein. Booking, payment aur introductions yahan nahi hote. Kisi aur ki details bina permission na bhejein.",
        ],
      ],
    ],
  },
  contact: {
    title: ["Contact NOIR", "NOIR se sampark"],
    intro: [
      "Check here for the operator’s published contact details. For an editorial query, include the page address and the passage you want clarified.",
      "Published jaankari se juda sawaal ho toh page ka link aur apna sawaal bhejein.",
    ],
    sections: [],
  },
  complaints: {
    title: ["Report a concern", "Shikayat bhejein"],
    intro: [
      "Describe what happened and include the page address. Keep identity documents, private photographs and other people’s contact details out of your message.",
      "Kya hua aur kis page par hua, batayein. Message mein ID, private photos ya kisi aur ki contact details na dein.",
    ],
    sections: [],
  },
  accessibility: {
    title: ["Accessibility", "Accessibility"],
    intro: [
      "Browse using the keyboard, enlarge the text with browser zoom, or switch between English and Hinglish in the header.",
      "Keyboard se browse karein, browser zoom se text badhaayein, ya header se English aur Hinglish badlein.",
    ],
    sections: [
      [
        ["Tell us about a barrier", "Koi dikkat aa rahi hai?"],
        [
          "Use the contact page with the page address and the action you were trying to complete.",
          "Contact page par link aur woh kaam batayein jo aap karna chahte the.",
        ],
      ],
    ],
  },
  faq: {
    title: ["Questions & answers", "Aapke sawaal"],
    intro: [
      "Answers about opportunities, boundaries and enquiries.",
      "Opportunities, boundaries aur enquiries se jude jawaab.",
    ],
    sections: [],
  },
  apply: {
    title: ["Opportunity enquiry", "Opportunity ke baare mein poochhein"],
    intro: [
      "Check the current intake status here before sharing any details.",
      "Apni details share karne se pehle yahaan intake ka status dekhein.",
    ],
    sections: [],
  },
};

export const faq: [Pair, Pair][] = [
  [
    ["What does NOIR do?", "NOIR kya karta hai?"],
    [
      "We publish adult companionship guidance and information about opportunity enquiries in India. The site does not arrange meetings or accept payments.",
      "Hum India mein adult companionship aur opportunity enquiries par jaankari dete hain. Yahan meetings book nahi hoti aur payment nahi li jaati.",
    ],
  ],
  [
    ["Where can I see current openings?", "Current openings kahaan milengi?"],
    [
      "Open the Opportunities page for current listings and their closing dates. When there are no published openings, the page says so.",
      "Current roles aur unki closing dates Opportunities page par milengi. Agar koi opening nahi hai toh wahin bataya jayega.",
    ],
  ],
  [
    ["What should I share in an enquiry?", "Enquiry mein kya share karun?"],
    [
      "Use your preferred contact channel and provide only the details requested. Keep identity documents, private photos and bank details to yourself.",
      "Apna preferred contact channel chunein aur sirf maangi gayi details dein. ID, private photos aur bank details apne paas rakhein.",
    ],
  ],
];
