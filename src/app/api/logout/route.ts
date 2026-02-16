import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  try {
    const cookieStore = await cookies();
    
    // Clear user ID cookie
    cookieStore.set("user_id", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 0, // Set to 0 to expire immediately
    });
    cookieStore.set("user", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 0, // Set to 0 to expire immediately
    });

    return NextResponse.json({ message: "Logout successful" });
  } catch (error) {
    console.error("Error during logout:", error);
    return NextResponse.json(
      { error: "Error during logout" },
      { status: 500 }
    );
  }
} 