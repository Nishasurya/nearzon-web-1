import React, { useState } from "react";
import { Row, Col, Image, Input, Button, Popover, Menu, Card, Slider, Typography, Space, } from "antd";
import { Link } from "react-router-dom";
import { EnvironmentOutlined } from "@ant-design/icons";

import { useNavigate } from "react-router-dom";
import { SearchOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import near from "../assets/img/near.jpg"


const { Meta } = Card;
const { Title, Text } = Typography;
const Home = () => {
  const [open, setOpen] = useState(false);
  const [radius, setRadius] = useState(7);
  const navigate = useNavigate()

  const handleSellerLogin = () => {
    navigate("/sellerlogin")
  }

  const handleLogin = () => {
    navigate("/login")
  }
  const content = (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",


      }}
    >
      <div
        style={{
          width: 320,
          padding: "20px",
          textAlign: "center",
          borderRadius: "12px",

        }}
      >
        <Title level={4} style={{ color: "#002b80", marginBottom: 20 }}>
          Change location
        </Title>

        <Input placeholder="Enter address or ZIP" />

        <div
          style={{
            margin: "16px 0",
            fontWeight: "bold",
            color: "#666",
          }}
        >
          OR
        </div>

        <Button
          type="primary"
          icon={<EnvironmentOutlined />}

          style={{
            backgroundColor: "#ff6600",
            borderColor: "#ff6600",
            fontWeight: "bold",
            width: "100%",
            marginBottom: 20,
          }}
        >
          Detect my location
        </Button>

        <div style={{ marginBottom: 10, textAlign: "left" }}>
          <Text strong>Radius: {radius} kms</Text>
        </div>

        <Slider
          min={1}
          max={50}
          value={radius}
          onChange={(value) => setRadius(value)}
          tooltip={{ open: false }}
        />

        <Text type="secondary" style={{ display: "block", marginBottom: 20 }}>
          The shops & products within the defined radius will be displayed.
        </Text>

        <Button
          type="primary"

          style={{
            backgroundColor: "#ff6600",
            borderColor: "#ff6600",
            fontWeight: "bold",
            width: "100%",
          }}
        >
          Apply
        </Button>
      </div>
    </div>
  );

  const shops = [
    {
      title: "FreshMart Grocery",
      description:
        "Your neighborhood grocery store with fresh fruits, veggies, and daily essentials.",
      image:
        "https://media.istockphoto.com/id/1295901080/photo/shopping-cart-full-of-products.jpg",
    },
    {
      title: "EVS Grocery",
      description:
        "Your neighborhood grocery store with fresh fruits, veggies, and daily essentials.",
      image:
        "https://media.istockphoto.com/id/1403923802/photo/indian-grocery-shop-owner-in-store.jpg",
    },
    {
      title: "MS",
      description: "Test",
      image:
        "https://media.istockphoto.com/id/1403923802/photo/indian-grocery-shop-owner-in-store.jpg",
    },
  ];

  return (
    <>
      {/* Top Row */}
      <Row
        align="middle"
        justify="space-between"
        style={{ padding: "10px", background: "#fff" }}
      >
        {/* Logo */}
        <Col xs={24} sm={8} md={5} style={{ textAlign: "center" }}>
          <Image
            preview={false}
            style={{ width: "100px" }}
            src={near}
            alt="logo"
          />
        </Col>

        {/* Search + Location */}
        <Col xs={24} sm={12} md={10} style={{ textAlign: "left" }}>
          <div style={{ marginTop: "10px" }}>
            <Popover
              placement="bottomLeft"
              content={content}
              trigger="click"
              open={open}
              onOpenChange={(visible) => setOpen(visible)}
              overlayStyle={{ marginTop: "5px" }}
            >
              <p
                style={{
                  marginBottom: 8,
                  cursor: "pointer",
                  color: "black",
                  fontWeight: 500,
                }}
              >
                Deliver to:<span style={{ fontSize: "14px", fontWeight: "normal" }}>choose Location</span>
              </p>
            </Popover>

            <div style={{ display: "flex" }}>
              <Input
                placeholder="Search products..."
                style={{ maxWidth: "400px" }}
              />
              <Button
                type="primary"
                icon={<SearchOutlined />}
                style={{ marginLeft: 10 }}
              >
                Search
              </Button>
            </div>
          </div>
        </Col>

        {/* Cart Button */}
        <Col xs={24} sm={4} md={5} style={{ textAlign: "center" }}>
          <Row gutter={[10, 10]}>
            <Col>
              <Button
            icon={<ShoppingCartOutlined />}
            type="default"
            style={{ marginTop: "10px", width: "100px" }}
            onClick={handleSellerLogin}
          >
            Sign In
          </Button>
              {/* <Link to="/user/dashboard" style={{ color: "#1890ff", fontWeight: "500" }}>
                Sign In
              </Link> */}
            </Col>

            <Col>
              <Button
                icon={<ShoppingCartOutlined />}
                type="default"
                style={{ marginTop: "10px", width: "100px" }}
              >
                Cart
              </Button>
            </Col>
          </Row>
        </Col>


      </Row>

      {/* Navigation Bar */}
      <Row style={{ background: "#1677ff" }}>
        <Col span={24}>
          <Menu
            mode="horizontal"
            style={{
              background: "#1677ff",
              justifyContent: "left",
              color: "white",
              fontWeight: 500,
            }}
            items={[
              {
                key: "home",
                label: <span style={{ color: "white" }}>Home</span>,
              },
              {
                key: "deals",
                label: <span style={{ color: "white" }}>Weekly Deals</span>,
              },
              {
                key: "recipes",
                label: <span style={{ color: "white" }}>Recipes</span>,
              },
              {
                key: "list",
                label: <span style={{ color: "white" }}>My List</span>,
              },
              {
                key: "account",
                label: <span style={{ color: "white" }} onClick={handleLogin}> My Account</span>,
              },
            ]}
          />
        </Col>
      </Row>

      {/* Category Buttons */}
      <Row style={{ backgroundColor: "lightBlue" }}>
        <Col xs={24} sm={24} md={24}>
          <div
            style={{
              display: "flex",
              flexWrap: "nowrap",
              overflowX: "auto",
              backgroundColor: "lightgrey",
              padding: "10px",
              gap: "10px",
            }}
          >
            {Array(8)
              .fill("Food & Vegetable")
              .map((label, i) => (
                <Button
                  key={i}
                  style={{ borderRadius: "20px", flex: "0 0 auto" }}
                >
                  {label}
                </Button>
              ))}
          </div>
        </Col>
      </Row>


      <Row style={{ gap: "20px" }} >

        <Col xs={24} sm={24} md={5}>
          <Card style={{ marginTop: "30px", marginLeft: "10px" }} >
            <h3>Filters</h3>
            <Input placeholder="Search by name" />
            <Input
              style={{ marginTop: "30px" }}
              placeholder="Search by category"
            />
          </Card>
        </Col>


        <Col xs={24} sm={24} md={18}>

          <div
            style={{
              backgroundColor: "blue",
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              height: "40px",
              padding: "0 10px",
              marginTop: "30px",
              borderRadius: "5px",
            }}
          >
            <h3 style={{ color: "white", margin: 0 }}>Shops</h3>
          </div>

          <Row style={{ marginTop: "20px", gap: "20px" }}>
            {shops.map((shop, index) => (
              <Col xs={24} sm={12} md={6} key={index}>
                <Card
                  hoverable
                  style={{
                    borderRadius: "10px",
                    overflow: "hidden",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                  cover={
                    <img
                      alt={shop.title}
                      src={shop.image}
                      style={{
                        height: "100px",
                        width: "100%",
                        objectFit: "cover",
                      }}
                    />
                  }
                >
                  <Meta title={shop.title} description={shop.description} />
                  <Button
                    type="primary"
                    style={{
                      marginTop: "10px",
                      backgroundColor: "orange",
                      border: "none",
                    }}
                  >
                    Visit Product
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default Home;
