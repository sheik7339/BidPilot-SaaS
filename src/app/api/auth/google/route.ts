import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_for_dev_change_it";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    
    const { credential } = await request.json();
    
    if (!credential) {
      return NextResponse.json({ error: "Missing credential token" }, { status: 400 });
    }
    
    // Verify Google ID Token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    if (!payload || !payload.email || !payload.name) {
      return NextResponse.json({ error: "Invalid Google token" }, { status: 400 });
    }
    
    const { email, name } = payload;
    
    // Find or create user in MongoDB
    let user = await User.findOne({ email });
    if (!user) {
      // Create user with disabled password for OAuth
      user = await User.create({
        name,
        email,
        password: "OAUTH_USER_PASSWORD_DISABLED",
      });
    }
    
    // Create JWT Token
    const token = jwt.sign(
      { userId: user._id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    
    const response = NextResponse.json({ 
      message: "Google sign-in successful",
      user: { id: user._id, email: user.email, name: user.name }
    });
    
    // Set HTTP-only Cookie
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });
    
    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Google authentication failed" }, { status: 500 });
  }
}
