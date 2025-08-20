import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";
import type { DataTableProps,Column } from "./DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const columns: Column<User>[] = [
  { header: "ID", accessor: "id" },
  { header: "Name", accessor: "name" },
  { header: "Email", accessor: "email" },
  { header: "Role", accessor: "role" },
];


const data: User[] = [
  { id: 1, name: "AYAJ ", email: "AYAJ@example.com", role: "Admin" },
  { id: 2, name: "RAHMAN", email: "RAHMAN@example.com", role: "User" },
  { id: 3, name: "AYAJRAHMAN", email: "AYAJRAHMAN@example.com", role: "User" },
];


const DataTableUser = (props: DataTableProps<User>) => <DataTable<User> {...props} />;

const meta: Meta<typeof DataTableUser> = {
  title: "Components/DataTable",
  component: DataTableUser,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof DataTableUser>;


export const Datatable: Story = {
  args: {
    columns,
    data,
    striped: true,
    bordered: true,
    hover: true,
    responsive: true,
  },
};


export const NoStriped: Story = {
  args: {
    columns,
    data,
    striped: false,
    bordered: true,
    hover: true,
    responsive: true,
  },
};
