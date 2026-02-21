import { useState } from "react";
import { useArtworks } from "./hooks/useArtworks";
import { ArtworkTable } from "./components/ArtworkTable";
import type { Artwork } from "./types/artwork";
import { OverlayPanel } from "primereact/overlaypanel";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useRef } from "react";

function App() {
  const overlayRef = useRef<any>(null);
  const [selectCount, setSelectCount] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const rows = 12;

  const { artworks, loading, totalRecords } = useArtworks(page);

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const handlePageChange = (event: any) => {
    const newPage = event.page + 1;
    setPage(newPage);
  };
  
  const handleCustomSelection = () => {
    const count = parseInt(selectCount);

    if (!count || count <= 0) {
      alert("Enter valid number");
      return;
    }

    const newSelectedIds = new Set<number>(selectedIds);

    const rowsToSelect = artworks.slice(0, count);

    rowsToSelect.forEach((row) => {
      newSelectedIds.add(row.id);
    });

    setSelectedIds(newSelectedIds);
    setSelectCount("");
    overlayRef.current.hide();
  };

  const handleSelectionChange = (e: any) => {
    const selectedRows: Artwork[] = e.value;

    const newSelectedIds = new Set<number>(selectedIds);

    selectedRows.forEach((row) => {
      newSelectedIds.add(row.id);
    });

    artworks.forEach((row) => {
      const isStillSelected = selectedRows.some((r) => r.id === row.id);
      if (!isStillSelected) {
        newSelectedIds.delete(row.id);
      }
    });

    setSelectedIds(newSelectedIds);
  };

  const selectedRowsOnPage = artworks.filter((row) =>
    selectedIds.has(row.id)
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Art Institute Data</h2>

      <div style={{ marginBottom: "1rem" }}>
        <Button
          label="Custom Select"
          icon="pi pi-list"
          onClick={(e) => overlayRef.current.toggle(e)}
        />

        <OverlayPanel ref={overlayRef}>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <InputText
              type="number"
              placeholder="Enter number"
              value={selectCount}
              onChange={(e) => setSelectCount(e.target.value)}
            />
            <Button label="Apply" onClick={handleCustomSelection} />
          </div>
        </OverlayPanel>
      </div>

      <ArtworkTable
        artworks={artworks}
        loading={loading}
        totalRecords={totalRecords}
        page={page}
        rows={rows}
        onPageChange={handlePageChange}
        selectedRows={selectedRowsOnPage}
        onSelectionChange={handleSelectionChange}
      />
    </div>
  );
}

export default App;