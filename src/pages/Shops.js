import React, { useEffect, useState } from "react";
import { Row, Col, Card, Input, Button, Select, Typography } from "antd";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import ShopServ from "../service/ShopServ";

const { Option } = Select;
const { Title } = Typography;
const { Meta } = Card;

const ShopPage = () => {
    const [shops, setShops] = useState([]);
    const [name, setName] = useState("");
    const [zipcode, setZipcode] = useState("");
    const [category, setCategory] = useState("");
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    const fetchShops = async () => {
        try {
            const response = await ShopServ.index({});
            setShops(response);

            // Optional: extract unique categories for filter
            const uniqueCategories = [
                ...new Set(response.map((shop) => shop.category)),
            ];
            setCategories(uniqueCategories);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchShops();
    }, []);

    const applyFilters = () => {
        let filtered = shops;
        if (name) {
            filtered = filtered.filter((shop) =>
                shop.name.toLowerCase().includes(name.toLowerCase())
            );
        }
        if (zipcode) {
            filtered = filtered.filter((shop) => shop.zipcode === zipcode);
        }
        if (category) {
            filtered = filtered.filter((shop) => shop.category === category);
        }
        setShops(filtered);
    };

    const resetFilters = () => {
        setName("");
        setZipcode("");
        setCategory("");
        fetchShops();
    };

    return (
        <>

            <Navbar></Navbar>

            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
                {/* Sidebar Filters */}
                <aside style={{ width: "250px" }}>
                    <Card>
                        <Title level={4}>Filters</Title>
                        <Input
                            placeholder="Search by name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={{ marginBottom: "10px" }}
                        />
                        <Input
                            placeholder="Enter zipcode"
                            type="number"
                            value={zipcode}
                            onChange={(e) => setZipcode(e.target.value)}
                            style={{ marginBottom: "10px" }}
                        />

                        <Button
                            type="primary"
                            onClick={applyFilters}
                            style={{ width: "100%", marginBottom: "10px" }}
                        >
                            Apply
                        </Button>
                        <Button onClick={resetFilters} style={{ width: "100%" }}>
                            Reset
                        </Button>
                    </Card>
                </aside>

                {/* Shops Grid */}
                <div style={{ flex: 1 }}>
                    <Row>
                        <Col xs={24} sm={12} md={23} style={{backgroundColor: "blue", 
                                    borderRadius: "4px",}}>
                            <Title
                                level={5}
                                style={{
                                    marginLeft:"10px",
                                    color: "white",
                                    marginTop:"5px"

                                  }}
                            >
                                Shops
                            </Title>
                        </Col>
                    </Row>

                    {shops.length === 0 && <p>No shops available.</p>}
                    <Row gutter={[]}>
                        {shops.map((shop) => (
                            <Col xs={24} sm={12} md={4} lg={6} key={shop.id}  style={{marginTop:"10px"}}>
                                <Card

                                    hoverable
                                    style={{
                                        borderRadius: "15px",

                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        height: "100%",
                                        width: "80%",

                                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                        transition: "transform 0.2s ease, box-shadow 0.2s ease",
                                    }}
                                    cover={
                                        <img
                                            alt={shop.name}
                                            src={shop.imageUrl}
                                            style={{
                                                height: "150px",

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
                                                {shop.name}
                                            </span>
                                        }
                                        description={
                                            <span style={{ fontSize: "14px", color: "#666" }}>
                                                {shop.description}
                                            </span>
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
                                        onClick={() => navigate(`/products/${shop.id}`)}
                                    >
                                        Visit Product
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

export default ShopPage;
