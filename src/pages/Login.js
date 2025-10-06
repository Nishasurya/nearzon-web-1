import React from "react";
import { Form, Input, Button, Card, Typography,notification } from "antd";
import AuthServ from "../service/AuthServ";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
const { Text } = Typography;

const Login = () => {
  const navigate = useNavigate()
   const [notify, contextHolder] = notification.useNotification();
  const onFinish = async (values) => {
    console.log(values)
    try {
      const response = await AuthServ.login(values);
      console.log(response)
        notify.success({
        message: "Login Success"
      })
      navigate('/admin/dashboard')

    } catch (error) {

    }
  };
  return (
    <div style={{ backgroundColor: "blue" }}>
        {contextHolder}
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
          title="Welcome Back"
          bordered={false}
          style={{ width: 450, boxShadow: "0 4px 12px rgba(0,0,0,0.1)", textAlign: "center" }}
        >
          <Form
            name="login"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
          >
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
              rules={[{ required: true, message: "Please enter your password!" }]}
            >
              <Input.Password placeholder="Enter your password" />
            </Form.Item>

            {/* Submit Button */}
            <Form.Item>
              <Button type="primary" htmlType="submit" block>
              Login
            </Button>

              {/* <Link to="/admin/dashboard" style={{ color: "#1890ff", fontWeight: "500" }}>
                Login
              </Link> */}
            </Form.Item>

            {/* Sign Up Link */}
            <div style={{ textAlign: "center" }}>
              <Text>
                Don’t have an account?{" "}
                <a href="/signup" style={{ color: "#1890ff", fontWeight: "500" }}>
                  Sign Up
                </a>
              </Text>
            </div>
          </Form>
        </Card>
      </div>

    </div>
  );
};

export default Login;
