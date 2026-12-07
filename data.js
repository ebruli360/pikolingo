const APP_DATA = {
  objects: [
    { id: 'cat', en: 'Cat', tr: 'Kedi', emoji: '🐱', cat: 'animals' },
    { id: 'dog', en: 'Dog', tr: 'Köpek', emoji: '🐶', cat: 'animals' },
    { id: 'bird', en: 'Bird', tr: 'Kuş', emoji: '🐦', cat: 'animals' },
    { id: 'fish', en: 'Fish', tr: 'Balık', emoji: '🐟', cat: 'animals' },
    { id: 'duck', en: 'Duck', tr: 'Ördek', emoji: '🦆', cat: 'animals' },
    { id: 'butterfly', en: 'Butterfly', tr: 'Kelebek', emoji: '🦋', cat: 'animals' },
    { id: 'lion', en: 'Lion', tr: 'Aslan', emoji: '🦁', cat: 'animals' },
    { id: 'elephant', en: 'Elephant', tr: 'Fil', emoji: '🐘', cat: 'animals' },
    { id: 'frog', en: 'Frog', tr: 'Kurbağa', emoji: '🐸', cat: 'animals' },

    { id: 'apple', en: 'Apple', tr: 'Elma', emoji: '🍎', cat: 'fruits' },
    { id: 'banana', en: 'Banana', tr: 'Muz', emoji: '🍌', cat: 'fruits' },
    { id: 'strawberry', en: 'Strawberry', tr: 'Çilek', emoji: '🍓', cat: 'fruits' },
    { id: 'orange', en: 'Orange', tr: 'Portakal', emoji: '🍊', cat: 'fruits' },
    { id: 'grapes', en: 'Grapes', tr: 'Üzüm', emoji: '🍇', cat: 'fruits' },
    { id: 'watermelon', en: 'Watermelon', tr: 'Karpuz', emoji: '🍉', cat: 'fruits' },

    { id: 'ball', en: 'Ball', tr: 'Top', emoji: '⚽', cat: 'toys' },
    { id: 'car', en: 'Car', tr: 'Araba', emoji: '🚗', cat: 'toys' },
    { id: 'sun', en: 'Sun', tr: 'Güneş', emoji: '☀️', cat: 'toys' },
    { id: 'star', en: 'Star', tr: 'Yıldız', emoji: '⭐', cat: 'toys' },
    { id: 'flower', en: 'Flower', tr: 'Çiçek', emoji: '🌸', cat: 'toys' },
    { id: 'book', en: 'Book', tr: 'Kitap', emoji: '📖', cat: 'toys' },
    { id: 'rocket', en: 'Rocket', tr: 'Roket', emoji: '🚀', cat: 'toys' },
    { id: 'balloon', en: 'Balloon', tr: 'Balon', emoji: '🎈', cat: 'toys' }
  ],

  numbers: [
    { num: 1, en: 'One', emoji: '🍎', color: '#ff595e' },
    { num: 2, en: 'Two', emoji: '🦋', color: '#ff924c' },
    { num: 3, en: 'Three', emoji: '⭐', color: '#ffca3a' },
    { num: 4, en: 'Four', emoji: '🌸', color: '#8ac926' },
    { num: 5, en: 'Five', emoji: '🐟', color: '#1982c4' },
    { num: 6, en: 'Six', emoji: '🍓', color: '#6a4c93' },
    { num: 7, en: 'Seven', emoji: '🎈', color: '#ff6b9d' },
    { num: 8, en: 'Eight', emoji: '🐤', color: '#06d6a0' },
    { num: 9, en: 'Nine', emoji: '🚗', color: '#4ea8de' },
    { num: 10, en: 'Ten', emoji: '🌟', color: '#9b5de5' }
  ],

  greetings: [
    { en: 'Hello!', tr: 'Merhaba!', emoji: '👋', speech: 'Hello!' },
    { en: 'Bye-bye!', tr: 'Hoşça kal!', emoji: '🙋', speech: 'Bye bye!' },
    { en: 'Good morning!', tr: 'Günaydın!', emoji: '🌅', speech: 'Good morning!' },
    { en: 'Good night!', tr: 'İyi geceler!', emoji: '🌙', speech: 'Good night!' },
    { en: 'Thank you!', tr: 'Teşekkür ederim!', emoji: '💖', speech: 'Thank you!' },
    { en: 'Please!', tr: 'Lütfen!', emoji: '🙏', speech: 'Please!' },
    { en: 'I am happy!', tr: 'Ben mutluyum!', emoji: '😄', speech: 'I am happy!' },
    { en: 'Good job!', tr: 'Aferin!', emoji: '👏', speech: 'Good job!' }
  ],

  palette: [
    { name: 'Red', hex: '#ff4d6d' },
    { name: 'Orange', hex: '#ff9f1c' },
    { name: 'Yellow', hex: '#ffd166' },
    { name: 'Green', hex: '#06d6a0' },
    { name: 'Blue', hex: '#4ea8de' },
    { name: 'Purple', hex: '#9b5de5' },
    { name: 'Pink', hex: '#ff85c0' },
    { name: 'Brown', hex: '#a97142' }
  ],

  coloringTemplates: [
    {
      id: 'butterfly',
      en: 'Butterfly',
      emoji: '🦋',
      svg: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
        <path class="paintable" d="M145,115 C95,40 20,60 40,130 C50,165 110,160 145,135 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <path class="paintable" d="M155,115 C205,40 280,60 260,130 C250,165 190,160 155,135 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <path class="paintable" d="M145,140 C95,155 55,215 95,230 C130,242 145,195 145,160 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <path class="paintable" d="M155,140 C205,155 245,215 205,230 C170,242 155,195 155,160 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <ellipse class="paintable" cx="150" cy="145" rx="14" ry="52" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle class="paintable" cx="150" cy="82" r="16" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <path d="M142,68 Q125,35 112,42" fill="none" stroke="#2c2a4a" stroke-width="4" stroke-linecap="round"/>
        <path d="M158,68 Q175,35 188,42" fill="none" stroke="#2c2a4a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="144" cy="80" r="2.5" fill="#2c2a4a"/>
        <circle cx="156" cy="80" r="2.5" fill="#2c2a4a"/>
      </svg>`
    },
    {
      id: 'apple',
      en: 'Apple',
      emoji: '🍎',
      svg: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
        <path class="paintable" d="M150,70 C150,40 185,25 198,42 C205,52 175,78 150,70 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <path d="M150,72 Q145,45 135,34" fill="none" stroke="#2c2a4a" stroke-width="6" stroke-linecap="round"/>
        <path class="paintable" d="M150,82 C110,60 55,95 65,165 C75,220 120,235 150,220 C180,235 225,220 235,165 C245,95 190,60 150,82 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle cx="122" cy="145" r="5" fill="#2c2a4a"/>
        <circle cx="178" cy="145" r="5" fill="#2c2a4a"/>
        <path d="M135,168 Q150,182 165,168" fill="none" stroke="#2c2a4a" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'sun',
      en: 'Sun',
      emoji: '☀️',
      svg: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
        <polygon class="paintable" points="150,15 166,52 134,52" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <polygon class="paintable" points="150,245 166,208 134,208" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <polygon class="paintable" points="35,130 72,114 72,146" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <polygon class="paintable" points="265,130 228,114 228,146" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <polygon class="paintable" points="70,50 105,65 85,85" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <polygon class="paintable" points="230,50 195,65 215,85" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <polygon class="paintable" points="70,210 105,195 85,175" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <polygon class="paintable" points="230,210 195,195 215,175" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <circle class="paintable" cx="150" cy="130" r="65" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle cx="128" cy="120" r="5" fill="#2c2a4a"/>
        <circle cx="172" cy="120" r="5" fill="#2c2a4a"/>
        <path d="M132,145 Q150,162 168,145" fill="none" stroke="#2c2a4a" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'car',
      en: 'Car',
      emoji: '🚗',
      svg: `<svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg">
        <path class="paintable" d="M75,115 L105,65 L195,65 L225,115 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5" stroke-linejoin="round"/>
        <path class="paintable" d="M40,115 L260,115 C272,115 278,125 278,145 L278,175 L22,175 L22,145 C22,125 28,115 40,115 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5" stroke-linejoin="round"/>
        <rect class="paintable" x="108" y="76" width="38" height="32" rx="6" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <rect class="paintable" x="154" y="76" width="38" height="32" rx="6" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <circle class="paintable" cx="82" cy="178" r="28" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle class="paintable" cx="218" cy="178" r="28" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle cx="82" cy="178" r="10" fill="#2c2a4a"/>
        <circle cx="218" cy="178" r="10" fill="#2c2a4a"/>
      </svg>`
    },
    {
      id: 'rocket',
      en: 'Rocket',
      emoji: '🚀',
      svg: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
        <path class="paintable" d="M150,25 C115,65 105,125 110,185 L190,185 C195,125 185,65 150,25 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <path class="paintable" d="M110,145 L70,195 L110,185 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5" stroke-linejoin="round"/>
        <path class="paintable" d="M190,145 L230,195 L190,185 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5" stroke-linejoin="round"/>
        <circle class="paintable" cx="150" cy="105" r="24" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <path class="paintable" d="M125,185 L150,235 L175,185 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="5" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: 'flower',
      en: 'Flower',
      emoji: '🌸',
      svg: `<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
        <path d="M150,150 L150,245" fill="none" stroke="#2c2a4a" stroke-width="7" stroke-linecap="round"/>
        <path class="paintable" d="M150,205 C185,180 205,205 180,225 C165,235 150,220 150,205 Z" fill="#ffffff" stroke="#2c2a4a" stroke-width="4"/>
        <circle class="paintable" cx="150" cy="65" r="30" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle class="paintable" cx="195" cy="98" r="30" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle class="paintable" cx="178" cy="148" r="30" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle class="paintable" cx="122" cy="148" r="30" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle class="paintable" cx="105" cy="98" r="30" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
        <circle class="paintable" cx="150" cy="112" r="28" fill="#ffffff" stroke="#2c2a4a" stroke-width="5"/>
      </svg>`
    }
  ],

  colors: [
    { id: 'red', en: 'Red', tr: 'Kırmızı', hex: '#ff4d6d', emoji: '🔴' },
    { id: 'blue', en: 'Blue', tr: 'Mavi', hex: '#4ea8de', emoji: '🔵' },
    { id: 'yellow', en: 'Yellow', tr: 'Sarı', hex: '#ffd166', emoji: '🟡' },
    { id: 'green', en: 'Green', tr: 'Yeşil', hex: '#06d6a0', emoji: '🟢' },
    { id: 'orange', en: 'Orange', tr: 'Turuncu', hex: '#ff9f1c', emoji: '🟠' },
    { id: 'purple', en: 'Purple', tr: 'Mor', hex: '#9b5de5', emoji: '🟣' },
    { id: 'pink', en: 'Pink', tr: 'Pembe', hex: '#ff85c0', emoji: '🩷' }
  ],

  shapes: [
    {
      en: 'Circle', tr: 'Daire',
      svg: `<svg width="64" height="64" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="#ff6b9d" stroke="#2c2a4a" stroke-width="4"/></svg>`
    },
    {
      en: 'Star', tr: 'Yıldız',
      svg: `<svg width="64" height="64" viewBox="0 0 80 80"><polygon points="40,6 49,28 73,30 55,46 60,70 40,57 20,70 25,46 7,30 31,28" fill="#ffd166" stroke="#2c2a4a" stroke-width="4" stroke-linejoin="round"/></svg>`
    },
    {
      en: 'Triangle', tr: 'Üçgen',
      svg: `<svg width="64" height="64" viewBox="0 0 80 80"><polygon points="40,10 72,68 8,68" fill="#06d6a0" stroke="#2c2a4a" stroke-width="4" stroke-linejoin="round"/></svg>`
    },
    {
      en: 'Square', tr: 'Kare',
      svg: `<svg width="64" height="64" viewBox="0 0 80 80"><rect x="12" y="12" width="56" height="56" rx="8" fill="#4ea8de" stroke="#2c2a4a" stroke-width="4"/></svg>`
    },
    {
      en: 'Heart', tr: 'Kalp',
      svg: `<svg width="64" height="64" viewBox="0 0 80 80"><path d="M40,68 C16,52 8,36 8,24 C8,14 16,8 25,8 C32,8 37,12 40,17 C43,12 48,8 55,8 C64,8 72,14 72,24 C72,36 64,52 40,68 Z" fill="#ff4d6d" stroke="#2c2a4a" stroke-width="4"/></svg>`
    }
  ],

  stories: [
    {
      id: 'morning',
      title: '☀️ Good Morning',
      night: false,
      sceneHtml: `
        <div class="anim-actor actor-cloud">☁️</div>
        <div class="anim-actor actor-sun">☀️</div>
        <div class="anim-actor actor-bird">🐦</div>
      `,
      steps: [
        { delay: 0, text: 'Look! The sun is waking up! ☀️', speech: 'Look... The sun... is waking up!' },
        { delay: 3600, text: 'Good morning, bird! 🐦', speech: 'Gooood morning... little bird!' }
      ]
    },
    {
      id: 'cat',
      title: '🐱 Happy Cat',
      night: false,
      sceneHtml: `
        <div class="anim-actor actor-cat">🐱</div>
        <div class="anim-actor actor-bfly">🦋</div>
      `,
      steps: [
        { delay: 0, text: 'Jump, cat, jump! 🐱', speech: 'Jump... cat... jump!' },
        { delay: 3400, text: 'Hello, butterfly! 🦋', speech: 'Hellooo... butterfly!' }
      ]
    },
    {
      id: 'car',
      title: '🚗 Fast Car',
      night: false,
      sceneHtml: `
        <div class="story-road"></div>
        <div class="anim-actor actor-flag">🏁</div>
        <div class="anim-actor actor-car">🚗</div>
      `,
      steps: [
        { delay: 0, text: 'Beep beep! Here comes the red car! 🚗', speech: 'Beep beep!... Here comes... the red car!' },
        { delay: 3800, text: 'Yay! You did it! 🏁', speech: 'Yaaay!... You did it!' }
      ]
    },
    {
      id: 'night',
      title: '🌙 Good Night',
      night: true,
      sceneHtml: `
        <div class="anim-actor actor-star-1">⭐</div>
        <div class="anim-actor actor-star-2">🌟</div>
        <div class="anim-actor actor-moon">🌙</div>
        <div class="anim-actor actor-owl">🦉</div>
      `,
      steps: [
        { delay: 0, text: 'Twinkle, twinkle, little star! ⭐', speech: 'Twinkle... twinkle... little star!' },
        { delay: 3800, text: 'Good night, moon! 🌙', speech: 'Gooood night... moon!' }
      ]
    }
  ],

  stickers: [
    { id: 's1', emoji: '🦁', name: 'Leo Lion', unlockStars: 1 },
    { id: 's2', emoji: '🌈', name: 'Rainbow', unlockStars: 3 },
    { id: 's3', emoji: '🦋', name: 'Butterfly', unlockStars: 5 },
    { id: 's4', emoji: '🚀', name: 'Rocket', unlockStars: 8 },
    { id: 's5', emoji: '🦄', name: 'Unicorn', unlockStars: 12 },
    { id: 's6', emoji: '👑', name: 'Super Star', unlockStars: 16 }
  ]
};
