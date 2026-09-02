import { barberGalleryMedia } from "@/data/gallery";

export type StoryMedia = {
  id: string;
  type: "image" | "video";
  /** Caminho em /public (ex: /gallery/luiz-corte-01.jpg) */
  src: string;
  alt: string;
  /** Só para imagem — tempo em tela (padrão 5s) */
  durationMs?: number;
  /** Miniatura do destaque quando o item é vídeo */
  poster?: string;
};

export type Highlight = {
  id: string;
  /** Nome do destaque, como no Instagram (ex: Cortes, Kids) */
  label: string;
  items: StoryMedia[];
};

function toStoryMedia(items: typeof barberGalleryMedia.luiz): StoryMedia[] {
  return items.map(({ id, type, src, alt, durationMs, poster }) => ({
    id,
    type,
    src,
    alt,
    durationMs,
    poster,
  }));
}

/**
 * Portfólio por barbeiro.
 * Mídia real vem de data/gallery.ts (barberGalleryMedia).
 */
export const portfolios: Record<string, Highlight[]> = {
  luiz: [
    {
      id: "cortes",
      label: "Cortes",
      items: toStoryMedia(barberGalleryMedia.luiz),
    },
  ],
  isaque: [
    {
      id: "cortes",
      label: "Cortes",
      items: [
        {
          id: "corte-1",
          type: "image",
          src: "/portfolio/placeholder-1.svg",
          alt: "Corte feito pelo Isaque",
        },
        {
          id: "corte-2",
          type: "image",
          src: "/portfolio/placeholder-3.svg",
          alt: "Antes e depois de corte do Isaque",
        },
      ],
    },
    {
      id: "kids",
      label: "Kids",
      items: [
        {
          id: "kids-1",
          type: "image",
          src: "/portfolio/placeholder-2.svg",
          alt: "Atendimento kid do Isaque",
        },
      ],
    },
  ],
};

export function getHighlightCoverSrc(highlight: Highlight): string {
  const image = highlight.items.find((item) => item.type === "image");
  if (image) return image.src;

  const videoWithPoster = highlight.items.find(
    (item) => item.type === "video" && item.poster,
  );
  if (videoWithPoster?.poster) return videoWithPoster.poster;

  return "/portfolio/placeholder-1.svg";
}

export function getPortfolioByBarberId(barberId: string | null | undefined) {
  if (!barberId) return [];
  return portfolios[barberId] ?? [];
}
