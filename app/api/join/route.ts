
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // 1. Read membership form details
    const fullName = formData.get("fullName")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const location = formData.get("location")?.toString().trim() || "";
    const phone = formData.get("phone")?.toString().trim() || "";
    const interest = formData.get("interest")?.toString().trim() || "";
    const occupation = formData.get("occupation")?.toString().trim() || "";
    const uttarakhandOrigin = formData.get("uttarakhandOrigin")?.toString().trim() || "";
    const message = formData.get("message")?.toString().trim() || "";

    // 2. Validate required fields
    if (!fullName || !email || !location || !interest) {
      return Response.json(
        {
          success: false,
          message: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Validate email address
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // 3. Google Sheets configuration
    const sheetsUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL;
    const sheetsSecret = process.env.GOOGLE_SHEETS_API_SECRET;

    if (!sheetsUrl || !sheetsSecret) {
      throw new Error("Google Sheets configuration is missing");
    }

    // Prevent user input from becoming spreadsheet formulas
    const safeCell = (value: string) =>
      /^[=+\-@]/.test(value) ? "'" + value : value;

    // 4. Save membership details to Google Sheets
    const sheetsResponse = await fetch(sheetsUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        fullName: safeCell(fullName),
        email: safeCell(email),
        location: safeCell(location),
        phone: phone ? "'" + phone : "",
        interest: safeCell(interest),
        occupation: safeCell(occupation),
        uttarakhandOrigin: safeCell(uttarakhandOrigin),
        message: safeCell(message),
        apiSecret: sheetsSecret,
      }),
      cache: "no-store",
    });

    if (!sheetsResponse.ok) {
      throw new Error(
        `Google Sheets request failed: ${sheetsResponse.status}`
      );
    }

    const sheetsResult = await sheetsResponse.json();

    if (sheetsResult.success !== true) {
      throw new Error("Google Sheets did not save the registration");
    }

    console.log("Membership registration saved successfully.");

    // 5. Send email notification
    // Email failure must not affect a saved registration
    try {
      const gmailUser = process.env.GMAIL_USER;
      const gmailPassword = process.env.GMAIL_APP_PASSWORD;

      if (!gmailUser || !gmailPassword) {
        throw new Error("Gmail configuration is missing");
      }

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPassword,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 10000,
      });

      await transporter.sendMail({
        from: gmailUser,
        to: "ukdbuk@gmail.com",
        replyTo: email,
        subject: `New UKDBUK join request from ${fullName}`,
        text: `
New UKDBUK Membership Registration

Name: ${fullName}
Email: ${email}
Town or city: ${location}
Phone: ${phone || "Not provided"}
Interest: ${interest}
Occupation: ${occupation || "Not provided"}
Uttarakhand Origin: ${uttarakhandOrigin || "Not provided"}

Message:
${message || "Not provided"}
        `,
      });

      console.log("Membership notification email sent.");

    } catch (emailError) {
      console.error("EMAIL NOTIFICATION ERROR:", emailError);
    }

    // 6. Return successful registration
    return Response.json({
      success: true,
      message: "Join request received",
    });

  } catch (error) {
    console.error("MEMBERSHIP REGISTRATION ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to save registration. Please try again.",
      },
      { status: 500 }
    );
  }
}
