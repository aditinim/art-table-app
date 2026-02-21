import { useEffect, useState } from "react";
import type { Artwork } from "../types/artwork";
import { fetchArtworks } from "../api/artworkApi";

export const useArtworks = (page: number) => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [totalRecords, setTotalRecords] = useState<number>(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const data = await fetchArtworks(page);

        setArtworks(data.data);
        setTotalRecords(data.pagination.total);

      } catch (error) {
        console.error("Error fetching artworks:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [page]);

  return { artworks, loading, totalRecords };
};