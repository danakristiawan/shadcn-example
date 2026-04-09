"use client";

import { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "./data-table-column-header";
import { Checkbox } from "@/components/ui/checkbox";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Hris = {
  idPegawai: number;
  nama: string;
  nip18: string;
  email: string;
  namaSatker: string;
  jabatan: Jabatan[];
  pangkat: Pangkat;
};
export type Jabatan = {
  namaJabatan: string;
};
export type Pangkat = {
  kodeGolongan: string;
  namaPangkat: string;
};

export const columns: ColumnDef<Hris>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "nama",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Nama" />
    ),
  },
  {
    accessorKey: "nip18",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Nip" />
    ),
  },
  {
    id: "pangkat",
    accessorFn: (row) =>
      row.pangkat
        ? `${row.pangkat.namaPangkat} (${row.pangkat.kodeGolongan})`
        : "-",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Pangkat" />
    ),
  },
  {
    id: "jabatan",
    accessorFn: (row) => row.jabatan?.map((j) => j.namaJabatan).join(", "),
    header: "Jabatan",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "namaSatker",
    header: "Satker",
  },
];
