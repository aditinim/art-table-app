import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import type { Artwork } from "../types/artwork";

interface Props {
  artworks: Artwork[];
  loading: boolean;
  totalRecords: number;
  page: number;
  rows: number;
  onPageChange: (event: any) => void;
  selectedRows: Artwork[];
  onSelectionChange: (event: any) => void;
}

export const ArtworkTable = ({
  artworks,
  loading,
  totalRecords,
  page,
  rows,
  onPageChange,
  selectedRows,
  onSelectionChange
}: Props) => {
  return (
    <DataTable
      value={artworks}
      loading={loading}
      paginator
      rows={rows}
      totalRecords={totalRecords}
      first={(page - 1) * rows}
      onPage={onPageChange}
      lazy
      selectionMode="checkbox"
      selection={selectedRows}
      onSelectionChange={onSelectionChange}
      dataKey="id"
      responsiveLayout="scroll"
    >
      <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
      <Column field="title" header="Title" />
      <Column field="place_of_origin" header="Place of Origin" />
      <Column field="artist_display" header="Artist" />
      <Column field="inscriptions" header="Inscriptions" />
      <Column field="date_start" header="Start Date" />
      <Column field="date_end" header="End Date" />
    </DataTable>
  );
};