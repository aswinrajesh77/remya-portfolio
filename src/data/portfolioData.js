// All editable client content lives here.
const img = (n) => ({ src: `/images/${n}.jpg`, srcSet: `/images/${n}-640.jpg 640w, /images/${n}.jpg 1200w` })
export const data = {
  name: 'Remya R', brand: 'REMYA R', title: 'Video Presenter & Content Writer',
  intro: 'Bringing ideas to life through confident video presentations and meaningful content.',
  subIntro: 'Passionate about communication, creative storytelling, and creating engaging experiences through video presentations and content.',
  bio: "I'm Remya R, a creative professional specializing in video presenting and content writing. I enjoy transforming ideas into engaging video presentations and meaningful content through effective communication. With a passion for creativity and storytelling, I strive to create content that connects with audiences.",
  company: 'Neu IPlus Education Pvt Ltd', position: 'Video Presenter & Content Writer', experience: '1 Year',
  skills: ['Video Presenting', 'Content Writing', 'Camera Presentation', 'Communication'],
  services: [
    { icon: 'Video', title: 'Video Presenting', desc: 'Confident, clear on-camera presenting that delivers your message in a way audiences can follow and remember.' },
    { icon: 'PenLine', title: 'Content Writing', desc: 'Thoughtful, engaging written content shaped around your message and your audience.' },
  ],
  email: 'remyaramesh2k5@gmail.com', whatsappDisplay: '9562436240', whatsappLink: 'https://wa.me/919562436240',
  instagram: 'https://www.instagram.com/rrmya__?bqrl=MTJlc2cyN2hvN29mMw==',
  linkedin: 'https://www.linkedin.com/in/remya-ramesh-719820450', youtube: '',
  reels: [
    'https://www.instagram.com/reel/De37EBCDPiR/?dmpr=Z3JqMWZuMHlrbG0y',
    'https://www.instagram.com/reel/DauwftYCgpy/?fqnt=cGR3eGNxaGVqbGRx',
    'https://www.instagram.com/reel/DaVJg8-lTmJ/?evlk=MWhlNGVvbjB2emw1ZA==',
    'https://www.instagram.com/reel/Dey9r12m-Hp/?fqnt=MTVkcTlodTJub2N0OQ==',
  ].map((url, i) => ({ url, label: `Reel ${String(i + 1).padStart(2, '0')}` })),
  images: { hero: img('remya-hero'), about: img('remya-about'), contact: img('remya-contact') },
  projects: [],      // { title, description, link }
  testimonials: [],  // { quote, name, role } - genuine ones only
  show: { previousWork: false, testimonials: false },
}
