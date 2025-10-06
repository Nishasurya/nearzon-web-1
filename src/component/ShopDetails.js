import React, { useState, useEffect } from "react";
import { Input, Button, Card, Row, Col, Select, Typography } from "antd";
import { useParams, useNavigate } from "react-router-dom";
import ProductServ from "../service/ProductServ"; // Your service to fetch products
import Navbar from "../pages/Navbar"
const { Title } = Typography;
const { Option } = Select;
const { Meta } = Card;

const ShopDetails = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [categories, setCategories] = useState([]);
  const { shopId } = useParams();



  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await ProductServ.single(shopId);
        setProducts(response || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, [shopId]);

  const applyFilters = () => {
    let filtered = [...products];
    if (name) filtered = filtered.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
    if (category) filtered = filtered.filter(p => p.category === category);
    if (minPrice) filtered = filtered.filter(p => p.price >= Number(minPrice));
    if (maxPrice) filtered = filtered.filter(p => p.price <= Number(maxPrice));
    setProducts(filtered);
  };

  const resetFilters = () => {
    setName("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");

  };

  return (
    <>
      <Navbar></Navbar>
      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {/* Sidebar Filters */}
       <aside style={{ width: "250px" }}>
  <h3>Filters</h3>
  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
    {/* Search by Name */}
    <Input
      placeholder="Search by name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

    {/* Category Filter */}
    <Select
      value={category}
      onChange={(value) => setCategory(value)}
      placeholder="Select category"
      style={{ width: "100%" }}
    >
      <Option value="">All Categories</Option>
      <Option value="grocery">Grocery</Option>
      <Option value="restaurant">Restaurant</Option>
      <Option value="pharmacy">Pharmacy</Option>
      <Option value="bakery">Bakery</Option>
      {/* If you also want dynamic categories */}
      {categories.map((cat) => (
        <Option key={cat} value={cat}>{cat}</Option>
      ))}
    </Select>

    {/* Price Filters */}
    <Input
      type="number"
      placeholder="Min Price"
      value={minPrice}
      onChange={(e) => setMinPrice(e.target.value)}
    />
    <Input
      type="number"
      placeholder="Max Price"
      value={maxPrice}
      onChange={(e) => setMaxPrice(e.target.value)}
    />

    {/* Buttons */}
    <Button type="primary" onClick={applyFilters}>Apply</Button>
    <Button onClick={resetFilters}>Reset</Button>
  </div>
</aside>

        {/* Product Grid */}
        <div style={{ flex: 1 }}>
          <Title level={5}>🛒 Products for {shopId}</Title>
          {products.length === 0 && <p>No products available.</p>}

          <Row gutter={[10, 10]}>
            {products.map((product) => (
              <Col xs={24} sm={12} md={4} lg={6} key={product.id}>
                <Card
                  hoverable
                  style={{
                    borderRadius: "15px",
                    overflow: "hidden",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    width:"80%"
                  }}
                  cover={
                    <img
                      alt={product.name}
                      src={product.imageUrl}
                      style={{
                        height: "130px",
                        objectFit: "cover",
                        borderTopLeftRadius: "15px",
                        borderTopRightRadius: "15px",
                      }}
                    />
                  }
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                  }}
                >
                  <Meta
                    title={
                      <span style={{ fontWeight: "bold", fontSize: "16px", color: "#333" }}>
                        {product.name}
                      </span>
                    }
                    description={
                      <div style={{ marginTop: "8px" }}>
                        <p style={{ margin: 0, fontSize: "13px", color: "#888" }}>
                          {product.category}
                        </p>
                        <p
                          style={{
                            margin: "5px 0 0",
                            fontSize: "15px",
                            fontWeight: "bold",
                            color: "#ff6600",
                          }}
                        >
                          ₹{product.price}
                        </p>
                      </div>
                    }
                  />
                  <Button
                    type="primary"
                    style={{
                      marginTop: "15px",
                      width: "100%",
                      background: "linear-gradient(90deg, #ff7e5f, #feb47b)",
                      border: "none",
                      borderRadius: "8px",
                      fontWeight: "bold",
                      transition: "0.3s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    Add to Cart
                  </Button>
                </Card>

              </Col>
            ))}
          </Row>
        </div>
      </div>
    </>

  );
};

export default ShopDetails;
