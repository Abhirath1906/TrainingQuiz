"use client";
import {
  Typography,
  Divider,
  Button,
  Layout,
  Drawer,
  Menu,
  Row,
  Col,
  Card,
  Statistic,
} from "antd";
import { MenuOutlined,UserOutlined,TeamOutlined,TrophyOutlined} from "@ant-design/icons";
import React, { useState } from "react";
import Link from "next/link";
import "../app/styles/global.css";

const { Header, Content,Footer } = Layout;

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const [totalStudents, setTotalStudents] = useState(1);

  const handleAddStudent = () => {
    setTotalStudents((prev) => prev + 1);
  };

  return (
    <Layout>
     
      <Header style={{ backgroundColor: "black" }}>
        <div
          className="divHeader"
          style={{ display: "flex", alignItems: "center" }}
        >
          <MenuOutlined
            style={{ fontSize: "30px", cursor: "pointer", color: "white" }}
            onClick={() => setOpen(true)}
          />
          <p
            className="HeaderText"
            
          >
            Student Management
          </p>
        </div>
      </Header>

  
      <Drawer
        placement="left"
        onClose={() => setOpen(false)}
        open={open}
        style={{backgroundColor:"black"}}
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

  
      <Content
        style={{ backgroundColor: "white", minHeight: "100vh", padding: "24px" }}
      >
        <div className="divContent">
          <Typography.Title level={2}>
            Welcome to Student Management Dashboard
          </Typography.Title>
          <Divider />

          
          <div style={{ marginBottom: "24px" }}>
            <Button
              type="primary"
              style={{ marginRight: "8px" }}
              onClick={handleAddStudent}
            >
              Add Student
            </Button>
            <Button type="default" style={{ marginRight: "8px" }}>
              View Students
            </Button>
            <Button danger>Logout</Button>
          </div>

          
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Card>
                <Statistic
                  title="Total Students"
                  value={totalStudents}
                  prefix={<UserOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card>
                <Statistic
                  title="Active Classes"
                  value={8}
                  prefix={<TeamOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card>
                <Statistic
                  title="Activities"
                  value={5}
                  prefix={<TrophyOutlined />}
                />
              </Card>
            </Col>
          </Row>
        </div>
      </Content>


      <Layout>
        <Footer style={{backgroundColor:"black",color:"white",marginTop:"-120px",height:"130px"}}>
          <p style={{display:"flex",justifyContent:"center"}}>@Student Management</p>
        </Footer>
      </Layout>
    </Layout>
  );
}
