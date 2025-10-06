import React from "react";
import { Form, Input, Button, Card, Typography } from "antd";
import AuthServ from "../service/AuthServ";
const { Text } = Typography;

const SignUp = () => {

  const onFinish = async (values) => {
    console.log(values)
    try {
      const response = await AuthServ.register(values);
      console.log(response)

    } catch (error) {

    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Card
        title="Create an Account"
        bordered={false}
        style={{ width: 400, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
      >
        <Form
          name="signup"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          {/* Full Name */}
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter your full name!" }]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>

          {/* Tenant ID */}
          <Form.Item
            label="Tenant ID"
            name="tenantId"
            rules={[{ required: true, message: "Please enter your tenant ID!" }]}
          >
            <Input placeholder="Enter your tenant ID" />
          </Form.Item>

          {/* Email */}
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Enter a valid email!" },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          {/* Password */}
          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter your password!" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Sign Up
            </Button>

            <div style={{ textAlign: 'center', marginTop: '10px' }}>
              <Text>Do you have a seller account? <a href="/sellerlogin">Sign in</a></Text>
            </div>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default SignUp;
