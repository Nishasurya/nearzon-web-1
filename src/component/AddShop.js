import React, { useState ,useEffect } from 'react';
import { Modal, Tabs, Form, Input, Button, TimePicker, InputNumber, Select } from 'antd';
import { ShopOutlined, EnvironmentOutlined, ContactsOutlined, IdcardOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import ShopServ from "../service/ShopServ";

const { TextArea } = Input;
const { Option } = Select;

const AddShop = ({ open, refreshShops, shopDetails, isEditing }) => {
    console.log(shopDetails)

    const ShopId =shopDetails.id

    console.log(ShopId)

  const defaultOpenTime = dayjs('08:00 AM', 'hh:mm A');
  const defaultCloseTime = dayjs('08:00 PM', 'hh:mm A');
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('shopDetails');
  const [submitting, setSubmitting] = useState(false);
  const [addresses, setAddresses] = useState([0]); // Start with 1 address section

  const addAddress = () => setAddresses([...addresses, addresses.length]);
  const removeAddress = (indexToRemove) =>
    setAddresses(addresses.filter((_, index) => index !== indexToRemove));

    useEffect(() => {
    if (isEditing && shopDetails) {
      form.setFieldsValue({
        ...shopDetails,
      
      });
    } else {
      form.resetFields(); // Reset form fields when not editing
    }
  }, [isEditing, shopDetails, form]);

const handleSubmit = async (values) => {
  try {
    setSubmitting(true);

    // ✅ Transform frontend values into backend shape
    const payload = {
      name: values.name,
      description: values.description,
      imageUrl: values.imageUrl,
      Contact: {
        email: values.email,
        phone: values.phone,
      },
      Business: {
        openingTime: values.openingTime?.format("HH:mm:ss"),
        closingTime: values.closingTime?.format("HH:mm:ss"),
        category: values.category,
        deliveryFee: values.deliveryFee,
        minOrderValue: values.minOrderValue,
      },
      ShopLocations: values.addresses?.map(addr => ({
        address: addr.address,
        city: addr.city,
        state: addr.state,
        zipCode: addr.zipCode,
        country: addr.country,
      })),
    };

    let response;
    if (isEditing) {
      response = await ShopServ.update(ShopId, payload);
    } else {
      response = await ShopServ.create(payload);
    }

    // notification.success({ message: response.message });
    handleClose(true);
  } catch (error) {
    // notification.error({ message: error.message || "Something went wrong" });
  } finally {
    setSubmitting(false);
  }
};



  const handleClose = (isNew) => {
    refreshShops(isNew);
    form.resetFields();
  };

  return (
    <Modal
      title={
        <span style={{ fontSize: "22px", color: "#550725", fontWeight: "bold" }}>
          {isEditing ? "Edit Shop" : "Create Shop"}
        </span>
      }
      open={open}
      onCancel={() => handleClose(false)}
      width={768}
      footer={[
        <Button
          key="cancel"
          onClick={() => handleClose(false)}
          disabled={submitting}
          style={{ backgroundColor: "red", color: "#fff" }}
        >
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          style={{ backgroundColor: "green" }}
          onClick={() => form.submit()} // triggers onFinish
          loading={submitting}
        >
          Submit
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          openingTime: defaultOpenTime,
          closingTime: defaultCloseTime,
          deliveryFee: 0,
          minOrderValue: 0,
        }}
      >
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          {/* Shop Details */}
          <Tabs.TabPane
            tab={<span><ShopOutlined /> Shop Details</span>}
            key="shopDetails"
          >
            <Form.Item
              name="name"
              label="Shop Name"
              rules={[{ required: true, message: 'Please input the shop name!' }]}
            >
              <Input placeholder="Shop Name" />
            </Form.Item>

            <Form.Item name="description" label="Description">
              <TextArea rows={4} placeholder="Shop description" />
            </Form.Item>

            <Form.Item name="imageUrl" label="Image URL">
              <Input placeholder="Image URL" />
            </Form.Item>
          </Tabs.TabPane>

          {/* Locations */}
          <Tabs.TabPane
            tab={<span><EnvironmentOutlined /> Locations</span>}
            key="locations"
          >
            <div style={{ maxHeight: "320px", overflowY: "auto", paddingRight: "10px", marginBottom: "20px" }}>
              {addresses.map((item, index) => (
                <div key={index} style={{ marginBottom: "20px", padding: "15px", borderBottom: "1px solid #eee", position: "relative" }}>
                  <p style={{ fontWeight: "bold" }}>Address {index + 1}</p>

                  <Form.Item name={['addresses', index, 'address']}><Input placeholder="Address" /></Form.Item>
                  <Form.Item name={['addresses', index, 'city']}><Input placeholder="City" /></Form.Item>
                  <Form.Item name={['addresses', index, 'state']}><Input placeholder="State" /></Form.Item>
                  <Form.Item name={['addresses', index, 'zipCode']}><Input placeholder="ZIP" /></Form.Item>
                  <Form.Item name={['addresses', index, 'country']}><Input placeholder="Country" /></Form.Item>

                  {addresses.length > 1 && (
                    <Button type="link" danger style={{ position: "absolute", top: 10, right: 10 }} onClick={() => removeAddress(index)}>
                      Remove
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <Form.Item>
              <Button type="dashed" onClick={addAddress} block>+ Add Location</Button>
            </Form.Item>
          </Tabs.TabPane>

          {/* Contact */}
          <Tabs.TabPane
            tab={<span><ContactsOutlined /> Contact</span>}
            key="contact"
          >
            <Form.Item name="email" label="Email" rules={[{ type: 'email', message: 'Invalid email!' }]}>
              <Input placeholder="Email" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Phone"
              rules={[{ pattern: /^[0-9\-\s\+\(\)]+$/, message: 'Enter valid phone number.' }]}
            >
              <Input placeholder="Phone" />
            </Form.Item>
          </Tabs.TabPane>

          {/* Business */}
          <Tabs.TabPane
            tab={<span><IdcardOutlined /> Business</span>}
            key="business"
          >
            <Form.Item name="openingTime" label="Opening Time" rules={[{ required: true }]}>
              <TimePicker format="hh:mm A" use12Hours style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item name="closingTime" label="Closing Time" rules={[{ required: true }]}>
              <TimePicker format="hh:mm A" use12Hours style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
              <Select placeholder="Select category">
                <Option value="grocery">Grocery</Option>
                <Option value="restaurant">Restaurant</Option>
                <Option value="pharmacy">Pharmacy</Option>
                <Option value="bakery">Bakery</Option>
              </Select>
            </Form.Item>

            <Form.Item label="Delivery Fee" name="deliveryFee" rules={[{ required: true }]}>
              <InputNumber
                min={0}
                formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={value => value.replace(/\$\s?|(,*)/g, '')}
                style={{ width: '100%' }}
              />
            </Form.Item>

            <Form.Item label="Min Order Value" name="minOrderValue" rules={[{ required: true }]}>
              <InputNumber
                min={0}
                formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={value => value.replace(/\$\s?|(,*)/g, '')}
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Tabs.TabPane>
        </Tabs>
      </Form>
    </Modal>
  );
};

export default AddShop;
