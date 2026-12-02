import { Elysia } from "elysia";
import { openapi } from '@elysia/openapi'
import { auth } from "@/lib/auth";
import { meRoutes } from "./me";
import { productRoutes } from "./products";

// API ทั้งหมดของร้านอยู่ใน instance นี้ตัวเดียว
// prefix ต้องตรงกับโฟลเดอร์ app/api/ ที่ Next ส่ง request เข้ามา
export const app = new Elysia({ prefix: "/api" })
.use(openapi())
.mount(auth.handler)
.get("/health", () => ({ ok: true,
    message : "Sever is running",
    name : "my-store"
 }))
 .get("/home", () => ({
    ok : true,
    message : "Welcome to the home page",
    name : "my-store"
 }))
 .use(productRoutes)
 .use(meRoutes);
 
