import React from 'react';
import { Card, Form, Input, Button, Divider, Space, Typography } from 'antd';
import { GoogleOutlined, FacebookOutlined, AppleOutlined } from '@ant-design/icons';

import { useNavigate } from 'react-router-dom';
import AuthServ from '../service/AuthServ';
const { Title, Text } = Typography;

const LoginPage = () => {
   const navigate = useNavigate()
   const onFinish = async (values) => {
    console.log(values)
    try {
      const response = await AuthServ.login(values);
      console.log(response)
      navigate('/user/dashboard')

    } catch (error) {

    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <Card
        style={{ width: 450, padding: 20 }}
        title={<Title level={5} style={{ textAlign: 'center' }}>Seller Login</Title>}
      >
        <Text style={{ display: 'block', textAlign: 'center', marginBottom: 20, color: 'rgba(0, 0, 0, 0.45)' }}>Sign in to manage your store</Text>
        {/* <Space direction="vertical" style={{ width: '100%' }}>
          <Button
            type="default"

            block
            icon={<GoogleOutlined />}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Sign in with Google
          </Button>
          <Button
            type="primary"

            block
            icon={<FacebookOutlined />}
            style={{ backgroundColor: '#1877f2', borderColor: '#1877f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Sign in with Facebook
          </Button>
          <Button
            type="default"

            block
            icon={<AppleOutlined />}
            style={{ backgroundColor: '#000000', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            Sign in with Apple
          </Button>
        </Space> */}

        <Divider plain>OR</Divider>

        <Form
          name="email-login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Please input your Email!' }]}
          >
            <Input placeholder="Email" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please input your Password!' }]}
          >
            <Input.Password placeholder="Password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ backgroundColor: "blue", color: "white"}} >
              Login
            </Button>
          </Form.Item>
        </Form>

        <Divider plain>OR</Divider>

        <Form
          name="phone-login"
          initialValues={{ remember: true }}
          // onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="phone"
            rules={[{ required: true, message: 'Please input your Phone Number!' }]}
          >
            <Input placeholder="Phone Number" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"

              block
              style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
            >
              Sign in with Phone
            </Button>
          </Form.Item>
        </Form>

        <Divider />

        <div style={{ textAlign: 'center' }}>
          <Text>Don't have a seller account? <a href="/signup">Sign up</a></Text>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;