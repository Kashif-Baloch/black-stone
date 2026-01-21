import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const { fullName, email, phone, password } = await request.json();

    // Validate input
    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Sign up user with Supabase (auto-confirm)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone: phone || null,
        },
      },
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Auto-login the user after successful signup
    if (data.user && !data.session) {
      // If no session, try to sign in
      const { data: signInData, error: signInError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (signInError) {
        return NextResponse.json(
          {
            message:
              "Account created but login failed. Please try logging in manually.",
            user: data.user,
            error: signInError.message,
          },
          { status: 201 },
        );
      }

      return NextResponse.json(
        {
          message: "Account created and logged in successfully",
          user: signInData.user,
          session: signInData.session,
        },
        { status: 201 },
      );
    }

    return NextResponse.json(
      {
        message: "Account created successfully",
        user: data.user,
        session: data.session,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
