import { NextResponse } from "next/server";
import {connectMongoDB} from "@/lib/mongodb";
import User from "@/models/user";
import bcrypt from "bcryptjs";

export async function POST(req){
    try{
        // Never trust a role sent by the client. Everyone signs up as "user";
        // admins are promoted manually in the database after verification.
        const {email,password}=await req.json();

        if (typeof email !== "string" || typeof password !== "string" || !email || password.length < 8) {
            return NextResponse.json({message:"A valid email and a password of at least 8 characters are required"},{status:400});
        }

        const hashedPassword=await bcrypt.hash(password,10);

        await connectMongoDB();
        await User.create({role:"user",email,password:hashedPassword});

        return NextResponse.json({message:"User registered successfully"},{status:201});
    }catch(e){
        console.log(e);
        return NextResponse.json({message:"User registration failed"},{status:500});
    }
}
