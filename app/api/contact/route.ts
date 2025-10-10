import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const { name, email, phone, inquiryType, message } = body

    if (!name || !email || !phone || !inquiryType || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Here you would typically:
    // 1. Send an email notification
    // 2. Save to database
    // 3. Send confirmation email to customer

    // For now, we'll just log and return success
    console.log("Contact form submission:", body)

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been received. We'll get back to you within 24 hours.",
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error processing contact form:", error)
    return NextResponse.json(
      { error: "Failed to process your request" },
      { status: 500 }
    )
  }
}