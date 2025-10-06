import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Space,
  Popconfirm,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import ProductServ from "../service/ProductServ";

import AddProduct from "../component/AddProduct"

const ProductSetUp = () => {
  const [products, setProducts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [addProduct,setAddProduct]=useState(false)
  const [productDetails, setProductDetails] = useState(null);

  const [searchText, setSearchText] = useState("");


  const fetchProduct =async()=>{
    try {
        const response = await ProductServ.index()
        setProducts(response)
        console.log(response)
    } catch (error) {
        
    }
  }

  useEffect(()=>{
    fetchProduct()
  },[])

  // Table Columns
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Price", dataIndex: "price", key: "price" },
    { title: "Stock", dataIndex: "stock", key: "stock" },
    { title: "Category", dataIndex: "category", key: "category" },
    { title: "Shop ID", dataIndex: "shopId", key: "shopId" },
    {
      title: "Image",
      dataIndex: "imageUrl",
      key: "imageUrl",
      render: (text) => (
        <img src={text} alt="product" style={{ width: 50, height: 50 }} />
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure to delete this product?"
            // onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];


   const handleProductOpen=()=>{
    setAddProduct(true)
    setIsEditing(false)
   }

     const handleEdit = (data) => {
    setProductDetails(data);
    setIsEditing(true);
    setAddProduct(true);
  };



     const refreshProduct = async (isRefresh) => {
    setAddProduct(false);
    if (isRefresh) {
     fetchProduct()
    }
  };


  // Search filter
  const filteredProducts = products.filter((p) =>
    p.name?.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Product Management</h2>

      {/* Search + Create Button */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <Input
          placeholder="Search by product name"
          prefix={<SearchOutlined />}
          style={{ width: 300 }}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleProductOpen}
        >
          Create
        </Button>
      </div>

      {/* Products Table */}
      <Table
        dataSource={filteredProducts}
        columns={columns}
        rowKey="id"
        bordered
      />
    {addProduct &&(
        <AddProduct 
        open={addProduct}
        productDetails={productDetails}
        isEditing={isEditing}
        refreshProduct={refreshProduct}

        />

    )}

   
    
    </div>
  );
};

export default ProductSetUp;
