export interface Testimonial {
  author: string;
  text: string;
  source: string;
}

export interface Project {
  name: string;
  icon: string;
  url: string;
  discussion?: string;
  description: string;
  quotes: [Testimonial, Testimonial, Testimonial];
}

const lattix = 'https://www.lattix.app/';
const muffle = 'https://www.getmuffle.com/';
const windowBunny = 'https://www.windowbunny.com/';
const reddit = 'https://www.reddit.com/r/ChatGPTCoding/comments/1myv3lr/i_built_a_chrome_extension_to_easily_track_and/';

export const projects: Project[] = [
  {
    name: 'Lattix',
    icon: '/projects/lattix.svg',
    url: lattix,
    description: 'A radically different take on macOS window managers. Save and launch your entire workspace across multiple monitors and Spaces in one click.',
    quotes: [
      {
        author: 'Shail Antani',
        text: 'Lattix have recently become one of my top goto apps. It solves such a niche but a very useful problem. Just a quick key press and all my windows open, and in the layout I want!',
        source: lattix + '#:~:text=Just%20a%20quick%20key%20press',
      },
      {
        author: 'V',
        text: "The app doesn't just remember them, it keeps their positions perfectly, which means my workflow is faster and far less repetitive.",
        source: lattix + '#testimonials',
      },
      {
        author: 'Alex Grosu',
        text: 'I can sincerely recommend the application to anyone who needs to run several programs at once and in the right places.',
        source: lattix + '#testimonials',
      },
    ],
  },
  {
    name: 'Muffle',
    icon: '/projects/muffle.png',
    url: muffle,
    description: "A native macOS app that blurs everything except the window you're working on.",
    quotes: [
      {
        author: 'Jacek Godorowski',
        text: 'It helps me keep people focused on the window I’m presenting instead of everything else happening on my screen.',
        source: muffle + '#testimonial',
      },
      {
        author: 'Ethan',
        text: 'This tool actually helps me ship faster by removing distractions.',
        source: muffle + '#testimonial',
      },
      {
        author: 'Basil',
        text: 'Muffle is simple, stable, and does exactly what it advertises efficiently.',
        source: muffle + '#testimonial',
      },
    ],
  },
  {
    name: 'WindowBunny',
    icon: '/projects/windowbunny.svg',
    url: windowBunny,
    description: 'Switch between windows on your Mac using just your trackpad.',
    quotes: [
      {
        author: 'u/SovereignCaliber',
        text: 'I like how simple the design is, it really seems as if that functionality should have existed by default on Mac.',
        source: windowBunny + '#testimonial',
      },
      {
        author: 'u/filthytoast',
        text: 'Setup takes seconds. No digging through 20 configuration options before you can actually use it.',
        source: windowBunny + '#testimonial',
      },
      {
        author: 'u/John_val',
        text: 'This app coupled with Swish is paradise for trackpad only users.',
        source: windowBunny + '#testimonial',
      },
    ],
  },
  {
    name: 'ChatSight',
    icon: '/projects/chatsight.png',
    url: 'https://chromewebstore.google.com/detail/chatsight-chatgpt-prompt/aamihahiiogceidpbnfgehacgiecephe?hl=en',
    discussion: reddit,
    description: 'A Chrome extension that adds table of contents to chatGPT chats.',
    quotes: [
      { author: 'u/wilailu', text: 'looks really clean and actually useful!', source: reddit },
      { author: 'u/eurotec4', text: 'Installed it, seems like a great extension!', source: reddit },
      { author: 'u/MechanizedMind', text: 'Damn this was much needed', source: reddit },
    ],
  },
];
