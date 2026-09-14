import {
  barberGalleryMedia,
  isaqueCortesMedia,
  isaqueKidsMedia,
  type BarberGalleryMedia,
} from "@/data/gallery";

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

function toStoryMedia(items: BarberGalleryMedia[]): StoryMedia[] {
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
      items: toStoryMedia(isaqueCortesMedia),
    },
    {
      id: "kids",
      label: "Kids",
      items: toStoryMedia(isaqueKidsMedia),
    },
  ],
};

export function getHighlightCover(highlight: Highlight): StoryMedia | null {
  // Preferência: foto do corte (como no Luiz)
  const image = highlight.items.find((item) => item.type === "image");
  if (image) return image;

  // Poster de vídeo só se for miniatura do corte (não perfil)
  const videoWithPoster = highlight.items.find(
    (item) => item.type === "video" && item.poster,
  );
  if (videoWithPoster?.poster) {
    return {
      id: `${videoWithPoster.id}-poster`,
      type: "image",
      src: videoWithPoster.poster,
      alt: videoWithPoster.alt,
    };
  }

  // Só vídeo: usa o próprio arquivo como capa (primeiro frame)
  const video = highlight.items.find((item) => item.type === "video");
  return video ?? null;
}

/** @deprecated use getHighlightCover */
export function getHighlightCoverSrc(highlight: Highlight): string {
  return getHighlightCover(highlight)?.src ?? "/portfolio/placeholder-1.svg";
}

export function getPortfolioByBarberId(barberId: string | null | undefined) {
  if (!barberId) return [];
  return portfolios[barberId] ?? [];
}
