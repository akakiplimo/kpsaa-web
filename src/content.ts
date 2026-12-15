/**
 * All site copy, links and images live here, so content changes never touch layout code.
 * NOTE: several paragraphs are still the placeholder text from the design mockups
 * (the "gaming PCs" copy, the address, phone, email and social handles). Replace them here.
 */
import logo from './assets/images/logo.webp';
import hero from './assets/images/hero.jpg';
import footer from './assets/images/footer.jpg';
import group from './assets/images/group.jpg';
import leader1 from './assets/images/leader1.jpg';
import leader2 from './assets/images/leader2.jpg';
import leader3 from './assets/images/leader3.jpg';
import leader4 from './assets/images/leader4.jpg';
import icon1 from './assets/images/icon1.png';
import icon2 from './assets/images/icon2.png';
import icon3 from './assets/images/icon3.png';
import icon4 from './assets/images/icon4.png';
import icon5 from './assets/images/icon5.png';
import event1 from './assets/images/event1.jpg';
import event2 from './assets/images/event2.jpg';
import event3 from './assets/images/event3.jpg';
import news1 from './assets/images/news1.jpg';
import news2 from './assets/images/news2.jpg';
import news3 from './assets/images/news3.jpg';
import news4 from './assets/images/news4.jpg';
import fund1 from './assets/images/fund1.jpg';
import fund2 from './assets/images/fund2.jpg';
import fund3 from './assets/images/fund3.jpg';
import fund4 from './assets/images/fund4.jpg';
import social1 from './assets/images/social1.png';
import social2 from './assets/images/social2.png';
import social3 from './assets/images/social3.png';
import social4 from './assets/images/social4.png';

/** Each route is a section of the page; the slug is its URL path. */
export const routes = [
  { id: 'home', slug: '', label: 'Home' },
  { id: 'about', slug: 'about', label: 'About Us' },
  { id: 'get-involved', slug: 'get-involved', label: 'Get Involved' },
  { id: 'events', slug: 'events', label: 'Events' },
  { id: 'news', slug: 'news', label: 'News & Stories' },
  { id: 'contact', slug: 'contact', label: 'Contact Us' },
] as const;

export type RouteId = (typeof routes)[number]['id'];

export const site = {
  name: 'Kagongo Primary School Alumni Association',
  shortName: 'KPSAA',
  address: ['123 Anywhere St.', 'Any City, State', 'Any Country'],
  phone: '(123) 456 7890',
  email: 'hello@reallygreatsite.com',
  /**
   * URL that accepts the contact form as a JSON POST ({ name, email, message }).
   * Leave empty to open the visitor's email app with the message filled in instead.
   */
  formEndpoint: '',
  socials: [
    { name: 'Facebook', handle: '@KPSAA Alumni', href: '', icon: social1 },
    { name: 'Instagram', handle: '@KPSAA Alumni', href: '', icon: social2 },
    { name: 'TikTok', handle: '@KPSAA Alumni', href: '', icon: social3 },
    { name: 'Twitch', handle: '@KPSAA Alumni', href: '', icon: social4 },
  ],
};

export const images = { logo, hero, footer, group };

export const intro = {
  title: 'Once a student, always a student',
  blocks: [
    [
      'Gaming is personal. That’s why every Overclock system is assembled with precision and tested to make sure you’re getting stable, consistent results.',
      'We’re here to give you both the speed and peace of mind you deserve.',
    ],
    [
      'Gaming is personal. That’s why every Overclock system is assembled with precision and tested to make sure you’re getting stable, consistent results.',
      'We’re here to give you both the speed and peace of mind you deserve.',
    ],
  ],
};

export const leadership = {
  title: 'KPSAA Leadership',
  lead: 'We make gaming PCs the way they should be — powerful, personal, and built to last. We make gaming PCs the way they should be — powerful, personal, and built to last. We make gaming PCs the way they should be — powerful, personal, and built to last. We make gaming PCs the way they should be — powerful, personal, and built to last. We make gaming PCs the way they should be — powerful, personal, and built to last.',
  people: [
    {
      role: 'Chairperson',
      name: 'John Gathenya',
      bio: 'We’re builders and gamers, so we understand what smooth gameplay actually means.',
      photo: leader1,
    },
    {
      role: 'Secretary',
      name: 'Quality craftsmanship',
      bio: 'Every system is built by hand, tested thoroughly, and tuned for performance.',
      photo: leader2,
    },
    {
      role: 'Vice Chairperson',
      name: 'Honest guidance',
      bio: 'We’ll help you find the right components without pushing what you don’t need.',
      photo: leader3,
    },
    {
      role: 'Treasurer',
      name: 'Long-term care',
      bio: 'We’ll keep your rig running like new with lifetime support and maintenance advice.',
      photo: leader4,
    },
  ],
};

export const committees = {
  title: 'KPSAA CBO Sub-committees',
  lead: 'Every association needs committees to head up the different areas and so do we. From the scholarship programme to school development to media and marketing, we have it all.',
  cue: 'Click for info',
  /** `photo` is optional: add an imported image to fill the blank area of a card. */
  items: [
    { title: 'Scholarships Sub-Committee', text: 'Dress up and join us for a classy dinner', photo: '' },
    { title: 'Pupil & Teacher Welfare Sub-Committee', text: 'Dress up and join us for a classy dinner', photo: '' },
    { title: 'Development Sub-Committee', text: 'Dress up and join us for a classy dinner', photo: '' },
    { title: 'Publicity, Media & Marketing', text: 'Dress up and join us for a classy dinner', photo: '' },
  ],
};

export const members = {
  title: 'KPSAA Members',
  lead: 'We make gaming PCs the way they should be — powerful, personal, and built to last. We make gaming PCs the way they should be — powerful, personal, and built to last. We make gaming PCs the way they should be — powerful, personal, and built to last.',
};

export const scholarship = {
  title: 'The HM Githaiga Scholarship Fund',
  items: [
    { title: 'Beneficiaries', text: 'Get the latest on the status of students you support', photo: fund1 },
    { title: 'Financial Reports', text: 'Fundraising and sponsorship reports from each year', photo: fund2 },
    { title: 'Fundraising Reports', text: 'A picture is truly worth a thousand words and more', photo: fund3 },
    { title: 'Annual Luncheon', text: 'Join us for the next fundraising luncheon', photo: fund4 },
  ],
};

export const giveBack = {
  title: 'You can always give back to Kagongo Primary School',
  body: 'From supporting the current students, the school and staff to secondary school fees for former candidates and college fees and support, there’s numerous ways one can plug in',
  hint: 'Click on the options to learn more',
  options: [
    { text: 'Purchasing of school materials and equipment for the current students', icon: icon1 },
    { text: 'Contribute towards school development and maintenance', icon: icon2 },
    { text: 'Support students via the HM Githaiga Scholarship Fund', icon: icon3 },
    { text: 'Provide guidance, counselling and mentorship for students', icon: icon4 },
    { text: 'Join the Kagongo Primary School Alumni Association', icon: icon5 },
  ],
};

export const events = {
  title: 'Join us for the next alumni event',
  body: [
    'We love to reconnect every so often to catch up, share ideas, look back and have fun together. We meet both in-person and online',
    'Join us for these upcoming events',
  ],
  cue: 'Click for info',
  items: [
    { title: 'End of year gala', text: 'Dress up and join us for a classy dinner', photo: event1 },
    { title: 'The Annual Run', text: 'Get your sports gear and keep fit with us', photo: event2 },
    { title: 'Mentorship', text: 'Join us for a school visit to catch up with the students', photo: event3 },
  ],
};

export const news = {
  title: 'More news and stories from us',
  items: [
    { title: 'Back in the day...', text: 'Memoirs from alumni from their time in school', photo: news1 },
    { title: 'Financial Reports', text: 'Fundraising and sponsorship reports from each year', photo: news2 },
    { title: 'Gallery', text: 'A picture is truly worth a thousand words and more', photo: news3 },
    { title: 'Testimonials', text: 'Stories from The HM Githaiga Scholarship fund students', photo: news4 },
  ],
};

export const contact = {
  formTitle: 'Leave us a message',
  formBody:
    'We love to hear from you. Kindly drop a kind message, word of encouragement or raise any queries here and we shall get back to you.',
  formNote: 'We only use your details to reply to you. Never submit passwords.',
  detailsTitle: 'Contact Us',
};
