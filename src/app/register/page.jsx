"use client";
import {
  Typography,
  Divider,
  Layout,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Breadcrumb,
  Card,
  Drawer,
  Menu
} from "antd";
import React, { useState } from "react";
import { MenuOutlined } from "@ant-design/icons";
import Link from "next/link";

const { Header, Content, Footer } = Layout;

export default function Registration() {
  const [form] = Form.useForm();
  const [Open,setOpen] = useState(false)

  const onFinish = (values) => {
   
    const existing = JSON.parse(localStorage.getItem("students") || "[]");
    const newStudent = {
      key: existing.length + 1,
      name: values.name,
      class: values.class,
      extracurricular: values.extracurricular,
      birthDate: values.birthDate.format("YYYY-MM-DD"),
    };
    localStorage.setItem("students", JSON.stringify([...existing, newStudent]));
    form.resetFields();
    alert("Student berhasil ditambahkan! Buka Student List untuk melihat data.");
  };

  return (
    <Layout>
      <Header style={{ backgroundColor: "black" }}>
        <div>
          <MenuOutlined
            style={{ fontSize: "30px", cursor: "pointer", color: "white" }}
            onClick={() => setOpen(true)}
          />
          <p className="HeaderText" style={{marginTop:"-70px",color:"white",marginLeft:"50px"}}>Student Registration</p>
        </div>
      </Header>



      <Drawer
        placement="left"
        onClose={() => setOpen(false)}
        open={Open}
        style={{ backgroundColor: "black" }}
      >
        <Menu mode="inline" theme="dark" style={{ backgroundColor: "black" }}>
          <Menu.Item>
            <Link href="/">Dashboard</Link>
          </Menu.Item>
          <Menu.Item>
            <Link href="/Studentlist">Student List</Link>
          </Menu.Item>
          <Menu.Item>
            <Link href="/register">Registration</Link>
          </Menu.Item>
        </Menu>
      </Drawer>

      <Content style={{ padding: "24px" }}>
        <Typography.Title level={2}>Register New Student</Typography.Title>
        <Breadcrumb>
          <Breadcrumb.Item><Link href="/Studentlist">Student List</Link></Breadcrumb.Item>
          <Breadcrumb.Item>Registration</Breadcrumb.Item>
        </Breadcrumb>
        <Divider />

        <Card>
          <Form form={form} layout="vertical" onFinish={onFinish}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: "Input The Student Name!" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="class"
              label="Class"
              rules={[{ required: true, message: "Please select class!" }]}
            >
              <Select>
                <Select.Option value="10">10</Select.Option>
                <Select.Option value="11">11</Select.Option>
                <Select.Option value="12">12</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="extracurricular"
              label="Extracurricular"
              rules={[{ required: true, message: "Please select extracurricular!" }]}
            >
              <Select>
                <Select.Option value="Football">Football</Select.Option>
                <Select.Option value="Basketball">Basketball</Select.Option>
                <Select.Option value="Esport">Esport</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="birthDate"
              label="Birth Date"
              rules={[{ required: true, message: "Please select date of birth!" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Add Student
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Content>

      <Footer style={{ backgroundColor: "black", color: "white", textAlign: "center" }}>
        @Student Management
      </Footer>
    </Layout>
  );
}
