import { columns, Hris } from "./columns";
import { DataTable } from "./data-table";

import hris from "./hris.json";

type HrisResponse = {
  data: Hris[];
};

async function getData(): Promise<Hris[]> {
  const res = hris as HrisResponse;
  return res.data;
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
