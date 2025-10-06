import React, { useState, useEffect, useContext } from "react";
import { Input, Button, Card, Row, Col, Select, Typography } from "antd";
import { useParams } from "react-router-dom";
import ProductServ from "../service/ProductServ";
import Navbar from "../pages/Navbar";
import { CartContext } from "../CartContext";

const { Title } = Typography;
const { Option } = Select;
const { Meta } = Card;

const ShopDetails = () => {
  const [products, setProducts] = useState([]);
  const [originalProducts, setOriginalProducts] = useState([]); // store unfiltered products
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [categories, setCategories] = useState([]);
  const { shopId } = useParams();
  const { addToCart } = useContext(CartContext);

  // ✅ Fetch products from backend
  const fetchProducts = async () => {
    try {
      const response = await ProductServ.single(shopId);
      setProducts(response || []);
      setOriginalProducts(response || []);

      // Extract unique categories dynamically
      const uniqueCats = [...new Set(response.map((p) => p.category))];
      setCategories(uniqueCats);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [shopId]);

  // ✅ Apply filters
  const applyFilters = () => {
    let filtered = [...originalProducts];

    if (name) filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(name.toLowerCase())
    );
    if (category) filtered = filtered.filter((p) => p.category === category);
    if (minPrice) filtered = filtered.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) filtered = filtered.filter((p) => p.price <= Number(maxPrice));

    setProducts(filtered);
  };

  // ✅ Reset filters
  const resetFilters = () => {
    setName("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setProducts(originalProducts);
  };

  return (
    <>
      <Navbar />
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
              {categories.map((cat) => (
                <Option key={cat} value={cat}>
                  {cat}
                </Option>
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
            <Button
              style={{ backgroundColor: "green", color: "white" }}
              onClick={applyFilters}
            >
              Apply
            </Button>
            <Button
              style={{ backgroundColor: "red", color: "white" }}
              onClick={resetFilters}
            >
              Reset
            </Button>
          </div>
        </aside>

        {/* Product Grid */}
        <div style={{ flex: 1 }}>
          <Title level={5}>🛒 Products for Shop ID: {shopId}</Title>
          {products.length === 0 && <p>No products available.</p>}

          <Row gutter={[16, 16]}>
            {products.map((product) => (
              <Col xs={24} sm={12} md={5}  key={product.id}>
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
                  }}
                  cover={
                    <img
                      alt={product.name}
                      src={product.imageUrl}
                      style={{
                        height: "150px",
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
                      <span
                        style={{
                          fontWeight: "bold",
                          fontSize: "16px",
                          color: "#333",
                        }}
                      >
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

                  {/* ✅ Add to Cart (fixed) */}
                  <Button
                    type="primary"
                    onClick={() => addToCart(product)} // only single product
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
