export type GalleryItem = {
  id: string;
  alt: string;
  /** Quando tiver a foto, preencha o caminho (ex: /gallery/studio-1.jpg) */
  src?: string;
};

/** Placeholders — troque src pelas fotos reais do studio */
export const galleryItems: GalleryItem[] = [
  { id: "studio-1", alt: "Ambiente da Império Barbearia" },
  { id: "studio-2", alt: "Área de atendimento" },
  { id: "studio-3", alt: "Detalhe do studio" },
  { id: "studio-4", alt: "Espaço da barbearia" },
];

export type BarberGalleryMedia = {
  id: string;
  type: "image" | "video";
  /** Caminho em /public (ex: /gallery/luiz-corte-1.mp4) */
  src: string;
  alt: string;
  durationMs?: number;
  /** Miniatura do destaque quando o item é vídeo */
  poster?: string;
};

/** Mídia real dos cortes — arquivos em public/gallery/ */
export const barberGalleryMedia: Record<string, BarberGalleryMedia[]> = {
  luiz: [
    {
      id: "corte-video-1",
      type: "video",
      src: "/gallery/luiz-corte-1.mp4",
      alt: "Corte feito pelo Luiz — vídeo 1",
      poster: "/gallery/luiz-corte-imagem-1.jpeg",
    },
    {
      id: "corte-imagem-1",
      type: "image",
      src: "/gallery/luiz-corte-imagem-1.jpeg",
      alt: "Corte feito pelo Luiz",
    },
    {
      id: "corte-video-2",
      type: "video",
      src: "/gallery/luiz-corte-2.mp4",
      alt: "Corte feito pelo Luiz — vídeo 2",
      poster: "/gallery/luiz-corte-imagem-2.jpeg",
    },
    {
      id: "corte-imagem-2",
      type: "image",
      src: "/gallery/luiz-corte-imagem-2.jpeg",
      alt: "Antes e depois de corte do Luiz",
    },
  ],
};
