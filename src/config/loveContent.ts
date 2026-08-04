import { LoveContentConfig, NonButtonResponses } from '../types';

export const DEFAULT_LOVE_CONTENT: LoveContentConfig = {
  recipientName: "Mon Amour",
  senderName: "Ton Âme Sœur",
  landingSubtitle: "J'ai quelque chose d'important à te montrer ❤️",
  questionTitle: "Veux-tu vraiment découvrir ce qu'il y a dans cette lettre ?",
  letterTitle: "Une Histoire Née entre les Livres",
  letterParagraphs: [
    "Tout a commencé là où dorment les plus belles histoires : à la médiathèque de notre école. Entre les rangées de livres, le doux parfum du papier et le silence feutré de cet endroit, nos regards se sont croisés pour la toute première fois.",
    "Un simple échange de sourires au détour d'un rayon, quelques chuchotements complices pour ne pas troubler la tranquillité du lieu... Et sans même le savoir, nous venions de tourner la première page de la plus belle aventure de ma vie.",
    "Depuis ce jour magique, chaque instant passé à tes côtés s'est transformé en un précieux souvenir. Ton sourire illumine mes journées les plus sombres, et ta présence rend chaque moment extraordinaire, bien au-delà de tous les mots jamais écrits.",
    "Aujourd'hui, je tenais à me souvenir d'où tout a démarré et à te rappeler à quel point tu es unique et irremplaçable à mes yeux. Merci d'écrire cette merveilleuse histoire avec moi, jour après jour."
  ],
  signature: "Avec tout mon amour pour toujours, ❤️",
  finalDeclarationTitle: "Tu es mon chapitre préféré",
  finalDeclarationBody: "Depuis ce premier regard échangé entre les étagères de la médiathèque, mon cœur bat pour toi. Merci d'éclairer ma vie chaque jour.",
  // Royalty free romantic instrumental piano music
  musicUrl: "https://assets.mixkit.co/music/preview/mixkit-romantic-wedding-piano-1090.mp3",
  musicTitle: "Mélodie Romantique",
  // Vidéo principale (dans le dossier public/video1.mp4)
  videoUrl: "/video1.mp4",
  videoCaption: "Nos plus doux souvenirs en mouvement",
  reels: [
    {
      id: "reel-1",
      title: "Promenade Romantique",
      videoUrl: "/reel1.mp4",
      caption: "Mains enlacées au bord de l'eau, le temps s'est arrêté... ❤️"
    },
    {
      id: "reel-2",
      title: "Moments de Rire",
      videoUrl: "/reel2.mp4",
      caption: "Ton rire qui résonne et illumine tout sur son passage ✨"
    }
  ],
  memories: [
    {
      id: "mem-1",
      title: "Notre Première Rencontre",
      date: "La Médiathèque de l'École",
      imageUrl: "/photo1.jpg",
      caption: "Un chuchotement, un regard partagé entre deux étagères de livres... Le début de notre histoire.",
      rotation: -3
    },
    {
      id: "mem-2",
      title: "Nos Premiers Chuchotements",
      date: "Heures d'Étude & Regards",
      imageUrl: "/photo2.jpg",
      caption: "Quand réviser n'était plus qu'un doux prétexte pour passer du temps près de toi.",
      rotation: 4
    },
    {
      id: "mem-3",
      title: "Rires & Complicité",
      date: "Au Quotidien",
      imageUrl: "/photo3.jpg",
      caption: "Ces complicités et ces fous rires qu'on ne cherchait même plus à cacher.",
      rotation: -2
    },
    {
      id: "mem-4",
      title: "Notre Chapitre Continu",
      date: "Aujourd'hui & Pour Toujours",
      imageUrl: "/photo4.jpg",
      caption: "Le monde est tellement plus beau quand on écrit notre avenir ensemble.",
      rotation: 3
    }
  ]
};

export const NON_BUTTON_RESPONSES: NonButtonResponses[] = [
  { text: "Non ? 🥺", movementType: "normal" },
  { text: "T'es sûr(e) ?", movementType: "shake" },
  { text: "Vraiment sûr(e) ?", movementType: "dodge" },
  { text: "Réfléchis encore...", movementType: "shake" },
  { text: "Tu veux vraiment me faire ça ?", movementType: "dodge" },
  { text: "Ça ne sert à rien de dire non 😂", movementType: "teleport" },
  { text: "Je vais finir par te convaincre ❤️", movementType: "rotate" },
  { text: "Tu es vraiment têtu(e) 😅", movementType: "dodge" },
  { text: "Je sais que tu vas cliquer sur Oui 😏", movementType: "teleport" },
  { text: "Allez...", movementType: "shake" },
  { text: "Promis ça vaut le coup ❤️", movementType: "rotate" },
  { text: "Encore Non ?", movementType: "teleport" },
  { text: "Tu me fais patienter...", movementType: "dodge" },
  { text: "Bon...", movementType: "shake" },
  { text: "Le bouton Oui est plus joli 😌", movementType: "rotate" },
  { text: "Tu ne peux pas résister éternellement 😄", movementType: "teleport" },
  { text: "Je t'attends...", movementType: "dodge" },
  { text: "Dernière chance...", movementType: "shake" },
  { text: "Clique sur Oui ❤️", movementType: "rotate" }
];
