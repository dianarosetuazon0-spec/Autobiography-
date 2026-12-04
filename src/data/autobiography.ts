export interface BlogPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  context: string;
}

export interface AutobiographyChapter {
  number: string;
  id: string;
  title: string;
  paragraphs: string[];
  photoIds?: string[];
}

export const AUTHOR_INFO = {
  blogTitle: 'MY STORY, HIS PURPOSE',
  author: 'Diana Rose O. Tuazon',
  birthDate: 'January 30, 2009',
  birthPlace: 'Sta. Cruz, Lubao, Pampanga',
  phone: '09650343434',
  email: 'dianaroseogarte@gmail.com',
  instagramHandle: '@urfav_yyang',
  instagramUrl: 'https://www.instagram.com/urfav_yyang?avpt=MTJnNnA5eDJkeWMzbg==',
  facebookUrl: 'https://www.facebook.com/share/1Erw5Mp6Lo/',
};

export const BLOG_PHOTOS: BlogPhoto[] = [
  {
    id: 'bookstore',
    src: '/assets/aistudio/received_1911400019823088_d4f7ee56.jpeg',
    alt: 'Diana Rose O. Tuazon seated at a bookstore table holding a small red camera',
    caption: 'A quiet moment in the bookstore with a little red camera.',
    context: 'Author Portrait',
  },
  {
    id: 'family',
    src: '/assets/aistudio/IMG20260829153534_69323e35.jpg',
    alt: 'Diana Rose with her father and siblings gathered indoors by the window',
    caption: 'At home with my father and siblings—the people I strive for every day.',
    context: 'Family & Roots',
  },
  {
    id: 'twinny',
    src: '/assets/aistudio/KAPI_FUJI-X_260910100208560_7d14a534.jpg',
    alt: 'Diana Rose and her best friend from Magalang smiling in a candid Fuji-X selfie',
    caption: 'With my twinny from Magalang—my sister, partner in crime, and constant encouragement.',
    context: 'Sisterhood',
  },
  {
    id: 'kdrama',
    src: '/assets/aistudio/d100a3f0bcf81e86fdb1cc92fbfdd192_afae618e.webp',
    alt: 'A tablet screen showing Diana Rose’s K-drama watchlist note',
    caption: 'My K-drama list—where I unwind and find a breather after heavy days.',
    context: 'Rest & K-Dramas',
  },
  {
    id: 'seaside',
    src: '/assets/aistudio/IMG_20260523_141615_0937_65eb8023.jpg',
    alt: 'Diana Rose standing barefoot on the beach beside calm blue ocean water',
    caption: 'By the sea—one of the peaceful places where my mind feels light again.',
    context: 'Nature Trip',
  },
  {
    id: 'hilltop',
    src: '/assets/aistudio/Messenger_creation_F73DFFEA-1E88-499A-82AF-A5F3C8823260_1901cb5f.jpeg',
    alt: 'Group selfie on a wooden viewpoint overlooking green hills and valleys',
    caption: 'A nature trip overlooking the hills, treasuring simple moments together.',
    context: 'Nature & Company',
  },
];

export const AUTOBIOGRAPHY_CHAPTERS: AutobiographyChapter[] = [
  {
    number: '01',
    id: 'roots-and-family',
    title: 'Roots & Family',
    paragraphs: [
      'I was born on January 30, 2009, at DAU, along Emilio Aguinaldo Street in Sta. Cruz, Lubao, Pampanga.',
      "I am the second eldest among five siblings, and I also have an older half-brother from my mother's side, although we do not share the same father. My parents are separated, and my siblings and I are under our father's care because my mother now has a new partner. Although my father is not always with us, he is always there for us in the ways he can be. He works hard to provide for our needs and usually comes home every Sunday. However, when his salary is not enough, he sometimes chooses not to come home and sends us money instead for our daily expenses and bills. Even though we do not always get to spend time with him, I know that he continues to work hard for us.",
    ],
    photoIds: ['family'],
  },
  {
    number: '02',
    id: 'sisterhood-in-magalang',
    title: 'My Twinny in Magalang',
    paragraphs: [
      'I also have a friend who lives in Magalang. She is not just an ordinary friend to me because I consider her my sister and my twinny. HEHEHE! She is my partner in crime, the friend who stays by my side not only during happy days but also when everything in my life feels confusing and difficult. She listens to me, encourages me when I feel like giving up, and reminds me to keep fighting. She is the first person who helped boost my confidence and encouraged me not to give up. I can tell her almost everything because she understands me, even the parts of me that are difficult to understand.',
    ],
    photoIds: ['twinny'],
  },
  {
    number: '03',
    id: 'rest-and-nature',
    title: 'K-Dramas, Nature, and Breathing Room',
    paragraphs: [
      'One of my favorite hobbies is watching K-dramas, especially when I am tired or when my mind feels overwhelmed. Whenever my responsibilities become too heavy, watching K-dramas helps me relax and temporarily forget my worries. It calms my mind and helps me feel less exhausted.',
      'Another hobby I enjoy is going on nature trips. Nature gives me peace and has become one of my safe places. Whenever I am surrounded by nature, I can temporarily set aside my worries and responsibilities. Being there helps me feel as if I am healing from everything I have been carrying. Sometimes, I become so focused on my responsibilities that I forget to take care of myself. I do not always give myself the rest I deserve, and I sometimes forget that I also need time to breathe and enjoy life.',
      'I have spent so much time focusing on the responsibilities left to me by my parents that I sometimes forget to consider my own needs. I have had to take on responsibilities that children my age should also be able to take a break from. Perhaps there are still parts of my childhood that I am trying to understand and find again. That is why, whenever I have the opportunity, I want to experience the things I enjoy, even if I cannot do them often. As long as I still have the chance to do what makes me happy, I want to treasure every moment.',
    ],
    photoIds: ['kdrama', 'seaside', 'hilltop'],
  },
  {
    number: '04',
    id: 'breaking-the-cycle',
    title: 'Achievements, Doubts, and Dreams',
    paragraphs: [
      'One of my achievements is receiving an Excellent Award despite the challenges I face at home and in school. There are times when my responsibilities become overwhelming, especially when household chores and schoolwork pile up at the same time. Sometimes, I feel like giving up because I cannot finish everything all at once. However, I continue to work hard because I want to achieve my dreams and make the people who believe in me proud.',
      "Another challenge I face is hearing people say that I will not finish my studies and that I might follow the same path as my mother. Their words hurt, but I have learned to use them as motivation. I want to prove that my parents' past does not determine my future. Just because my family has experienced difficulties does not mean that I have to repeat the same cycle.",
      'I know that reaching my dreams will not be easy, but I am determined to finish my studies, build a better future, and help provide for my siblings\' needs. I want to show that despite the challenges my family has faced, I can still choose a different path and become someone my family can be proud of.',
      'My biggest goal is to finish my studies and provide for my siblings\' needs. I also want to help my parents, especially my father, who continues to work hard for us. Someday, I want to give my family the things we cannot afford today and let them experience the happiness and comfort that we have been wishing for. I also want to prove to the people who look down on our family that their judgments do not define who we are or what we can become.',
    ],
  },
  {
    number: '05',
    id: 'faith-and-purpose',
    title: 'Faith & Purpose',
    paragraphs: [
      "I know I still have a long way to go and that many challenges will come along the way, but I will not let them stop me from pursuing my dreams. I believe that I can overcome these challenges as long as I continue to work hard, remain determined, and trust in God's plans for my life.",
      'Above all, my faith in God helps me understand my situation. There was a time when I asked Him why our family had to experience these difficulties. I wondered why we had to go through situations that other children might not have to face. But as time passed, I began to understand that our experiences have taught us important lessons. If we had not gone through these challenges, perhaps we would not have learned to become as independent, responsible, and strong as we are today.',
      'Our situation has taught us that our parents cannot always be beside us to help with everything. We have learned to do things on our own and face responsibilities without always depending on them. I believe that God has a purpose for everything we experience, even when we do not understand it right away. Perhaps these challenges are part of the reason we have learned to become stronger and more independent.',
      'My journey is not perfect, and I know I still have many things to learn. However, I will continue to trust God, work hard, and hold on to my dreams. I want to break the cycle of difficulties in our family and create a better future for my siblings and myself. Someday, I hope to look back on everything I have been through and realize that every struggle has helped shape me into the person I am meant to be.',
      'This is my story, a story filled with challenges, lessons, dreams, and faith. I may not understand everything that happens in my life today, but I believe that God has a purpose for every chapter. No matter how difficult the journey becomes, I will continue moving forward, trusting that He is guiding me toward the future He has prepared for me.',
    ],
  },
];
