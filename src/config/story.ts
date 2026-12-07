export type Memory = {
  src: string;
  alt: string;
  caption: string;
  kind?: "photo" | "video";
  poster?: string;
  position?: string;
  coolTone?: boolean;
};

const memoriesWithCoolTone = new Set([
  2, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 21,
]);
// Todos os dados pessoais ficam aqui. Vazio significa "ainda não preenchido".
export const story = {
  name: "[NOME DELA]",
  birthday: "2009-12-10",
  soundtrack: "media/audio/superpowers.mp3",
  soundtrackTitle: "Superpowers",
  soundtrackCover: "media/audio/never-enough.jpg",
  voice: "",
  openingPhotos: [
    "media/photos/childhood-01.webp",
    "media/photos/childhood-02.webp",
    "media/photos/childhood-03.webp",
    "media/photos/childhood-06.webp",
    "media/photos/childhood-04.webp",
    "media/photos/childhood-05.webp",
  ],
  ending: {
    src: "",
    alt: "A fotografia que encerra este filme",
    caption: "[UMA ÚLTIMA MEMÓRIA]",
  } as Memory,
  ourWay: [
    {
      title: "Seu sorriso.",
      text: "Uma das minhas coisas favoritas no mundo é ver você feliz.",
      photo: { src: "media/photos/memory-03.jpg", alt: "Você sorrindo, meio abaixada, na foto de vocês no espelho", caption: "" },
    },
    {
      title: "Seu abraço.",
      text: "Não importa como foi meu dia: estar nos seus braços sempre faz tudo ficar melhor.",
      photo: { src: "media/photos/memory-07.jpg", alt: "Vocês sorrindo juntos ao ar livre", caption: "" },
    },
    {
      title: "Sua presença.",
      text: "Não precisamos fazer nada de extraordinário. Só de estar com você, o meu dia já vale a pena.",
      photo: { src: "media/photos/memory-09.jpg", alt: "Vocês no espelho com bonés do Homem-Aranha", caption: "" },
    },
  ],
  declarationTitles: [
    "Seu jeitinho.",
    "Quem você é.",
    "O que sinto com você.",
    "Nosso futuro.",
  ],
  memoriesCover: {
    src: "media/videos/memory-clip.mp4",
    kind: "video",
    poster: "media/photos/memory-08.jpg",
    alt: "Vídeo de vocês juntos",
    caption: "",
  } satisfies Memory,
  memories: [
    ...Array.from({ length: 21 }, (_, index) => ({
      src: `media/photos/memory-${String(index + 1).padStart(2, "0")}.jpg`,
      alt: `Foto de vocês juntos, memória ${index + 1}`,
      caption: "",
      coolTone: memoriesWithCoolTone.has(index + 1),
    })),
    {
      src: "media/videos/memory-clip.mp4",
      alt: "Vídeo de vocês juntos",
      caption: "",
      kind: "video" as const,
    },
  ] as Memory[],
  declarations: [
    "Amo suas manias, suas brincadeiras e até aquelas pequenas coisas que você nem percebe que faz, mas que me fazem ficar ainda mais apaixonado por você e pela pessoa que você é.",
    "Quero que você nunca se esqueça do quanto é especial. Admiro a pessoa que você é e quero estar ao seu lado em cada fase da sua vida.",
    "Você me faz querer compartilhar até as coisas mais bobas do meu dia. Quando acontece algo bom, é para você que eu quero contar. Quando o dia é ruim, é o seu abraço que eu quero.",
    "Ainda quero conhecer tantos lugares com você, viver novas experiências e construir lembranças que um dia vamos recordar juntos.",
  ],
  letter: {
    greeting: "Meu amor,",
    paragraphs: [
      "Hoje é o seu dia, e eu queria encontrar uma maneira diferente de demonstrar um pouquinho do amor que sinto por você. Foi pensando nisso que fiz tudo isso, porque queria que você tivesse algo especial para guardar e revisitar sempre que sentisse vontade.",
      "Talvez eu não consiga demonstrar da melhor maneira tudo o que sinto, e às vezes até me faltem palavras, mas quero que você saiba o quanto é importante para mim. Amo seu jeito, nossas conversas, nossas brincadeiras e até aqueles momentos em que não fazemos absolutamente nada, mas que se tornam especiais simplesmente por estar com você.",
      "Quero que esse novo ciclo da sua vida seja cheio de felicidade, conquistas e momentos inesquecíveis. Que você nunca duvide da sua capacidade de realizar seus sonhos e que nunca se esqueça da pessoa incrível que é. Quero te ver crescer, conquistar suas coisas e se tornar cada vez mais feliz. E espero ter o privilégio de acompanhar tudo isso de pertinho.",
      "Ainda temos tantos lugares para conhecer, tantas coisas para viver e tantas histórias para contar. Espero que, daqui a alguns anos, possamos olhar para todas essas fotos e perceber que elas eram apenas o começo de algo muito maior.",
      "Obrigado por fazer parte da minha vida e por tornar tantos dos meus dias mais felizes.",
      "Feliz aniversário, minha princesa. Que Deus abençoe imensamente sua vida e que nunca te faltem motivos para sorrir.",
      "Eu te amo muito, muito mesmo.",
      "Com todo o meu amor,",
    ],
    signature: "Seu namorado.",
  },
  credits: { direction: "Davi", starring: "Duda e Davi" },
};
