import React, { useState } from "react";
import { Table, Input, Button, Space, Image } from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
} from "@ant-design/icons";

const ShopSetUp = () => {
  const [search, setSearch] = useState("");
  const [zip, setZip] = useState("");

  const data = [
    {
      key: 1,
      id: 1,
      name: "FreshMart Grocery",
      description:
        "Your neighborhood grocery store with fresh fruits, veggies, and daily essentials.",
      image: "https://via.placeholder.com/60x40.png?text=FreshMart",
      locations: "No locations",
    },
    {
      key: 2,
      id: 2,
      name: "EVS Grocery",
      description:
        "Your neighborhood grocery store with fresh fruits, veggies, and daily essentials.",
      image: "https://via.placeholder.com/60x80.png?text=EVS",
      locations: "No locations",
    },
    {
      key: 3,
      id: 8,
      name: "MS",
      description: "Test",
      image: "https://via.placeholder.com/60x80.png?text=MS",
      locations: "No locations",
    },
  ];

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: "5%",
    },
    {
      title: "Shop Name",
      dataIndex: "name",
      key: "name",
      width: "20%",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: "40%",
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (text) => <Image src={text} alt="shop" width={50} />,
      width: "15%",
    },
    {
      title: "Locations",
      dataIndex: "locations",
      key: "locations",
      width: "20%",
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Shop List</h2>

      {/* Filter Section */}
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 200 }}
        />
        <Input
          placeholder="Filter by ZIP code..."
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          style={{ width: 200 }}
        />
        <Button type="primary" icon={<SearchOutlined />}>
          Apply
        </Button>
        <Button icon={<ReloadOutlined />}>Reset</Button>
      </Space>

      {/* Action Buttons */}
      <Space style={{ marginBottom: 16, float: "right" }}>
        <Button type="primary" icon={<PlusOutlined />} style={{ background: "green" }}>
          Create Shop
        </Button>
        <Button icon={<EditOutlined />} style={{ background: "gold" }}>
          Edit
        </Button>
        <Button danger icon={<DeleteOutlined />}>
          Delete
        </Button>
      </Space>

      {/* Table */}
      <Table
        rowSelection={{ type: "radio" }}
        columns={columns}
        dataSource={data}
        pagination={false}
        bordered
      />
    </div>
  );
};

export default ShopSetUp;
