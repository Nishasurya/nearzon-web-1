import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Button, InputNumber, Select } from 'antd';
import ProductServ from "../service/ProductServ";

const { Option } = Select;

const AddShop = ({ open, refreshProduct, productDetails, isEditing }) => {

  const productId = productDetails?.id; // ✅ safe access

  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  // Initialize form fields on edit
  useEffect(() => {
    if (isEditing && productDetails) {
      form.setFieldsValue({
        ...productDetails,
      });
    } else {
      form.resetFields(); // reset for new product
    }
  }, [isEditing, productDetails, form]);

  const handleSubmit = async (values) => {
    try {
      setSubmitting(true);

      const payload = {
        name: values.name,
        price: values.price,
        stock: values.stock,
        category: values.category,
        shopId: values.shopId,
        imageUrl: values.imageUrl
      };

      if (isEditing && productId) {
        await ProductServ.update(productId, payload);
      } else {
        await ProductServ.create(payload);
      }

      handleClose(true); // refresh parent
    } catch (error) {
      console.error("Error saving product:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = (isNew) => {
    refreshProduct(isEditing ? true : isNew); // pass proper flag
    form.resetFields();
  };

  return (
    <Modal
      title={isEditing ? "Edit Product" : "Create Product"}
      open={open}
      onCancel={() => handleClose(false)}
      width={768}
      footer={[
        <Button key="cancel" onClick={() => handleClose(false)} disabled={submitting} style={{ backgroundColor: "red", color: "#fff" }}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" style={{ backgroundColor: "green" }} onClick={() => form.submit()} loading={submitting}>
          Submit
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="name" label="Name" rules={[{ required: true, message: "Please enter product name" }]}>
          <Input />
        </Form.Item>
        <Form.Item name="price" label="Price" rules={[{ required: true, message: "Please enter price" }]}>
          <InputNumber min={0} style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item name="stock" label="Stock" rules={[{ required: true, message: "Please enter stock" }]}>
          <InputNumber min={0} style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item name="category" label="Category" rules={[{ required: true }]}>
          <Select placeholder="Select category">
            <Option value="grocery">Grocery</Option>
            <Option value="restaurant">Restaurant</Option>
            <Option value="pharmacy">Pharmacy</Option>
            <Option value="bakery">Bakery</Option>
          </Select>
        </Form.Item>
        <Form.Item name="shopId" label="Shop ID" rules={[{ required: true, message: "Please enter shop ID" }]}>
          <InputNumber min={0} style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item name="imageUrl" label="Image URL" rules={[{ required: true, message: "Please enter image URL" }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddShop;
