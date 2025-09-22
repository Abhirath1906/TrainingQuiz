

"use client"
import React, { useState, useEffect } from "react";
import {
  Typography,
  Divider,
  Layout,
  Drawer,
  Menu,
  Table,
  Breadcrumb,
  Card,
  Row,
  Col
} from "antd";
import { MenuOutlined } from "@ant-design/icons";
import Link from "next/link";
import "../styles/global.css";

const { Header, Content, Footer } = Layout;

export default function StudentList() {
  const [open, setOpen] = useState(false);
  const [students, setStudents] = useState([]);


  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("students") || "[]");
    setStudents(stored);
  }, []);

  const cl = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Class", dataIndex: "class", key: "class" },
    { title: "Extracurricular", dataIndex: "extracurricular", key: "extracurricular" },
    { title: "Birth Date", dataIndex: "birthDate", key: "birthDate" },
  ];

  return (
    <Layout>
      <Header style={{ backgroundColor: "black" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <MenuOutlined
            style={{ fontSize: "30px", cursor: "pointer", color: "white" }}
            onClick={() => setOpen(true)}
          />
          <p className="HeaderText" style={{color:"white",marginLeft:"20px"}}>
            Student Management
          </p>
        </div>
      </Header>

      <Drawer
        placement="left"
        onClose={() => setOpen(false)}
        open={open}
        style={{ backgroundColor: "black" }}
      >
        <Menu mode="inline" theme="dark" style={{ backgroundColor: "black" }}>
          <Menu.Item><Link href="/">Dashboard</Link></Menu.Item>
          <Menu.Item><Link href="/Studentlist">Student List</Link></Menu.Item>
          <Menu.Item><Link href="/register">Registration</Link></Menu.Item>
        </Menu>
      </Drawer>

      <Content style={{ backgroundColor: "white", minHeight: "100vh", padding: "24px" }}>
        <Typography.Title level={2}>Student List</Typography.Title>
        <Breadcrumb>
          <Breadcrumb.Item><Link href="/">Dashboard</Link></Breadcrumb.Item>
          <Breadcrumb.Item>Student List</Breadcrumb.Item>
        </Breadcrumb>
        <Divider />

        <Row>
          <Col span={24}>
            <Card title="Student Table">
              <Table
                columns={cl}
                dataSource={students}
                pagination={{ pageSize: 5 }}
                rowKey="key"
              />
            </Card>
          </Col>
        </Row>
      </Content>

      <Footer style={{ backgroundColor: "black", color: "white", textAlign: "center" }}>
        @Student Management
      </Footer>
    </Layout>
  );
}
