import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// Official Cloudflare development test secret
const TURNSTILE_TEST_SECRET =
  "1x0000000000000000000000000000000AA";

const TURNSTILE_ACTION = "membership_join";

type TurnstileResult = {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
};

type SheetsResult = {
  success: boolean;
  code?: string;
  notificationSent?: boolean;
  notificationStatus?: string;
};

export async function POST(request: Request) {
  try {
    // Apply Cloudflare membership rate limiting
    type MembershipRateLimiter = {
      limit(options: {
        key: string;
      }): Promise<{ success: boolean }>;
    };

    let rateLimiter: MembershipRateLimiter | undefined;

    try {
      const { env } = getCloudflareContext();

      rateLimiter = (
        env as {
          MEMBERSHIP_RATE_LIMITER?: MembershipRateLimiter;
        }
      ).MEMBERSHIP_RATE_LIMITER;
    } catch {
      // Standalone Next.js local development has no Worker context.
    }

    if (rateLimiter) {
      const clientIp = request.headers
        .get("cf-connecting-ip")
        ?.trim();

      const rateLimitKey =
        clientIp ||
        (process.env.UKDBUK_BUILD_MODE === "local"
          ? "local-development"
          : "");

      if (!rateLimitKey) {
        return Response.json(
          {
            success: false,
            message: "Unable to verify request origin.",
          },
          { status: 503 }
        );
      }

      const { success } = await rateLimiter.limit({
        key: `membership:${rateLimitKey}`,
      });

      if (!success) {
        return Response.json(
          {
            success: false,
            code: "RATE_LIMIT_EXCEEDED",
            message:
              "Too many registration attempts. Please wait one minute and try again.",
          },
          {
            status: 429,
            headers: {
              "Retry-After": "60",
              "Cache-Control": "no-store",
            },
          }
        );
      }
    } else if (
      process.env.UKDBUK_BUILD_MODE !== "local"
    ) {
      console.error("Membership rate limiter unavailable.");

      return Response.json(
        {
          success: false,
          message:
            "Registration is temporarily unavailable. Please try again.",
        },
        { status: 503 }
      );
    }

    // Enforce a maximum request body size before parsing
    const MAX_REQUEST_BYTES = 32 * 1024;

    const payloadTooLarge = () =>
      Response.json(
        {
          success: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Your submission is too large.",
        },
        { status: 413 }
      );

    const contentLength = request.headers.get("content-length");

    if (contentLength !== null) {
      const declaredLength = Number(contentLength);

      if (
        !/^\d+$/.test(contentLength) ||
        !Number.isSafeInteger(declaredLength)
      ) {
        return Response.json(
          {
            success: false,
            message: "Invalid request size.",
          },
          { status: 400 }
        );
      }

      if (declaredLength > MAX_REQUEST_BYTES) {
        return payloadTooLarge();
      }
    }

    const contentType = request.headers.get("content-type") || "";

    if (
      !/^(multipart\/form-data|application\/x-www-form-urlencoded)(?:\s*;|$)/i.test(
        contentType
      )
    ) {
      return Response.json(
        {
          success: false,
          code: "UNSUPPORTED_CONTENT_TYPE",
          message: "Invalid submission format.",
        },
        { status: 415 }
      );
    }

    if (!request.body) {
      return Response.json(
        {
          success: false,
          message: "Missing submission data.",
        },
        { status: 400 }
      );
    }

    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        totalBytes += value.byteLength;

        if (totalBytes > MAX_REQUEST_BYTES) {
          void reader.cancel().catch(() => {});
          return payloadTooLarge();
        }

        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }

    const boundedBody = new Uint8Array(totalBytes);
    let offset = 0;

    for (const chunk of chunks) {
      boundedBody.set(chunk, offset);
      offset += chunk.byteLength;
    }

    let formData: FormData;

    try {
      formData = await new Response(boundedBody, {
        headers: {
          "Content-Type": contentType,
        },
      }).formData();
    } catch {
      return Response.json(
        {
          success: false,
          code: "INVALID_FORM_DATA",
          message: "Invalid submission data.",
        },
        { status: 400 }
      );
    }

    // Membership submissions must contain text fields only
    for (const value of formData.values()) {
      if (typeof value !== "string") {
        return Response.json(
          {
            success: false,
            code: "FILE_UPLOAD_NOT_ALLOWED",
            message: "File uploads are not permitted.",
          },
          { status: 400 }
        );
      }
    }

    // Confirm adult membership eligibility
    const ageConfirmations = formData.getAll("ageConfirmed");

    if (
      ageConfirmations.length !== 1 ||
      ageConfirmations[0] !== "yes"
    ) {
      return Response.json(
        {
          success: false,
          code: "AGE_CONFIRMATION_REQUIRED",
          message:
            "You must confirm that you are aged 18 or over to register.",
        },
        { status: 400 }
      );
    }

    // 1. Read membership form details
    const fullName =
      formData.get("fullName")?.toString().trim() || "";

    const gender =
      formData.get("gender")?.toString().trim() || "";

    const email =
      formData.get("email")?.toString().trim().toLowerCase() || "";

    const location =
      formData.get("location")?.toString().trim() || "";

    const phone =
      formData.get("phone")?.toString().trim() || "";

    const interest =
      formData.get("interest")?.toString().trim() || "";

    const occupation =
      formData.get("occupation")?.toString().trim() || "";

    const uttarakhandOrigin =
      formData.get("uttarakhandOrigin")?.toString().trim() || "";

    const message =
      formData.get("message")?.toString().trim() || "";

    const turnstileToken =
      formData.get("cf-turnstile-response")?.toString().trim() || "";

    // 2. Validate required fields
    // Message is the only optional membership field.
    if (
      !fullName ||
      !gender ||
      !email ||
      !location ||
      !phone ||
      !interest ||
      !occupation ||
      !uttarakhandOrigin
    ) {
      return Response.json(
        {
          success: false,
          code: "REQUIRED_FIELDS_MISSING",
          message: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Validate permitted gender options
    const allowedGenders = [
      "Male",
      "Female",
      "Prefer not to say",
    ];

    if (
      formData.getAll("gender").length !== 1 ||
      !allowedGenders.includes(gender)
    ) {
      return Response.json(
        {
          success: false,
          code: "INVALID_GENDER",
          message: "Please select a valid gender option.",
        },
        { status: 400 }
      );
    }

    // Validate maximum field lengths
    const fieldLimits = [
      { label: "Full name", value: fullName, max: 100 },
      { label: "Gender", value: gender, max: 20 },
      { label: "Email address", value: email, max: 254 },
      { label: "Town or city", value: location, max: 100 },
      { label: "Phone number", value: phone, max: 40 },
      { label: "Occupation", value: occupation, max: 100 },
      {
        label: "Connection to Uttarakhand",
        value: uttarakhandOrigin,
        max: 150,
      },
      { label: "Message", value: message, max: 2000 },
    ];

    for (const field of fieldLimits) {
      if (field.value.length > field.max) {
        return Response.json(
          {
            success: false,
            code: "FIELD_TOO_LONG",
            message: `${field.label} must not exceed ${field.max} characters.`,
          },
          { status: 400 }
        );
      }
    }

    // Validate permitted interest options
    const allowedInterests = [
      "community",
      "events",
      "volunteer",
      "culture",
      "other",
    ];

    if (!allowedInterests.includes(interest)) {
      return Response.json(
        {
          success: false,
          code: "INVALID_INTEREST",
          message: "Please select a valid area of interest.",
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

    // Validate mandatory UK and international phone number
    const parsedPhone = parsePhoneNumberFromString(phone, {
      defaultCountry: "GB",
      extract: false,
    });

    if (!parsedPhone || !parsedPhone.isValid()) {
      return Response.json(
        {
          success: false,
          code: "INVALID_PHONE",
          message:
            "Please enter a valid phone number, including the country code for international numbers.",
        },
        { status: 400 }
      );
    }

    // 3. Validate Turnstile security token
    if (!turnstileToken || turnstileToken.length > 2048) {
      return Response.json(
        {
          success: false,
          code: "TURNSTILE_REQUIRED",
          message:
            "Please complete the security verification and try again.",
        },
        { status: 400 }
      );
    }

    // Independent compile-time build-mode safeguard
    const buildMode = process.env.UKDBUK_BUILD_MODE;

    if (buildMode !== "local" && buildMode !== "production") {
      throw new Error("Invalid membership API build mode");
    }

    // Require an explicitly configured runtime test mode
    const testMode = process.env.TURNSTILE_TEST_MODE;

    if (testMode !== "true" && testMode !== "false") {
      throw new Error("Invalid Turnstile test mode configuration");
    }

    const isLocalTest = testMode === "true";

    // Production builds must never permit test mode,
    // even when accessed through a local hostname.
    if (buildMode === "production" && isLocalTest) {
      throw new Error(
        "Turnstile test mode is prohibited in production builds"
      );
    }

    const requestHostname =
      new URL(request.url).hostname.toLowerCase();

    const isLocalHostname = [
      "localhost",
      "127.0.0.1",
      "[::1]",
    ].includes(requestHostname);

    // Test mode requires both a local build and a local hostname
    if (
      isLocalTest &&
      (buildMode !== "local" || !isLocalHostname)
    ) {
      throw new Error("Turnstile test mode is not permitted here");
    }

    // Local builds must not process production registrations
    if (
      buildMode === "local" &&
      (!isLocalTest || !isLocalHostname)
    ) {
      throw new Error("Local build configuration is not permitted here");
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

    if (!turnstileSecret) {
      throw new Error("Turnstile configuration is missing");
    }

    // Recognise official dummy secret formats
    const isDummySecret =
      /^[123]x0+AA$/.test(turnstileSecret);

    // Local test mode must use the designated development secret
    if (
      isLocalTest &&
      turnstileSecret !== TURNSTILE_TEST_SECRET
    ) {
      throw new Error("Invalid local Turnstile test secret");
    }

    // Production verification must never use dummy secrets
    if (!isLocalTest && isDummySecret) {
      throw new Error("Turnstile dummy secret is not permitted");
    }

    // Read approved production hostnames
    const allowedHostnames = (
      process.env.TURNSTILE_ALLOWED_HOSTNAMES || ""
    )
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean);

    if (!isLocalTest && allowedHostnames.length === 0) {
      throw new Error("Turnstile allowed hostnames are missing");
    }

    // Reject unapproved request hostnames before calling Siteverify
    if (
      !isLocalTest &&
      !allowedHostnames.includes(requestHostname)
    ) {
      console.warn("Unapproved membership request hostname.");

      return Response.json(
        {
          success: false,
          code: "TURNSTILE_FAILED",
          message: "Security verification failed. Please try again.",
        },
        { status: 400 }
      );
    }

    // 4. Verify Turnstile token directly with Cloudflare
    let turnstileResult: TurnstileResult;

    try {
      const verificationBody = new URLSearchParams({
        secret: turnstileSecret,
        response: turnstileToken,
      });

      const verificationResponse = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: verificationBody.toString(),
          cache: "no-store",
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!verificationResponse.ok) {
        throw new Error("Turnstile verification service failed");
      }

      turnstileResult =
        (await verificationResponse.json()) as TurnstileResult;
    } catch {
      console.error("Turnstile verification service unavailable.");

      return Response.json(
        {
          success: false,
          code: "TURNSTILE_UNAVAILABLE",
          message:
            "Security verification is temporarily unavailable. Please try again.",
        },
        { status: 503 }
      );
    }

    // Reject unsuccessful security verification
    if (turnstileResult.success !== true) {
      console.warn("Turnstile verification rejected.");

      return Response.json(
        {
          success: false,
          code: "TURNSTILE_FAILED",
          message:
            "Security verification failed or expired. Please try again.",
        },
        { status: 400 }
      );
    }

    // Enforce strict hostname and action verification in production.
    // Official dummy responses do not represent real challenges.
    if (!isLocalTest) {
      const verifiedHostname =
        turnstileResult.hostname?.toLowerCase() || "";

      if (
        !allowedHostnames.includes(verifiedHostname) ||
        !allowedHostnames.includes(requestHostname) ||
        verifiedHostname !== requestHostname ||
        turnstileResult.action !== TURNSTILE_ACTION
      ) {
        console.warn("Turnstile hostname or action mismatch.");

        return Response.json(
          {
            success: false,
            code: "TURNSTILE_FAILED",
            message:
              "Security verification failed. Please try again.",
          },
          { status: 400 }
        );
      }
    }

    console.log("Turnstile verification successful.");

    // 5. Google Sheets configuration
    const sheetsUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL;
    const sheetsSecret = process.env.GOOGLE_SHEETS_API_SECRET;

    if (!sheetsUrl || !sheetsSecret) {
      throw new Error("Google Sheets configuration is missing");
    }

    // Prevent user input from becoming spreadsheet formulas
    const safeCell = (value: string) =>
      /^[=+\-@]/.test(value) ? "'" + value : value;

    // 6. Save membership details and request MailApp notification
    const sheetsResponse = await fetch(sheetsUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        fullName: safeCell(fullName),
        gender: safeCell(gender),
        email: email,
        phone: "'" + phone,
        location: safeCell(location),
        interest: safeCell(interest),
        occupation: safeCell(occupation),
        uttarakhandOrigin: safeCell(uttarakhandOrigin),
        message: safeCell(message),
        apiSecret: sheetsSecret,

        // Google Apps Script handles the notification
        sendNotification: true,
      }),
      cache: "no-store",
    });

    if (!sheetsResponse.ok) {
      throw new Error(
        `Google Sheets request failed: ${sheetsResponse.status}`
      );
    }

    const sheetsResult =
      (await sheetsResponse.json()) as SheetsResult;

    // Handle duplicate membership registrations
    if (sheetsResult.code === "DUPLICATE_EMAIL") {
      console.log("Duplicate membership registration prevented.");

      return Response.json(
        {
          success: false,
          code: "DUPLICATE_EMAIL",
          message:
            "Unable to complete this registration. Please contact UKDB if you have already applied.",
        },
        { status: 409 }
      );
    }

    // Handle other Google Sheets errors
    if (sheetsResult.success !== true) {
      throw new Error("Google Sheets did not save the registration");
    }

    console.log("Membership registration saved successfully.");

    // 7. Check Google MailApp notification status
    // Email failure must not affect a saved registration
    if (
      sheetsResult.notificationSent === true &&
      sheetsResult.notificationStatus === "SENT"
    ) {
      console.log(
        "Membership notification email sent via Google MailApp."
      );
    } else if (sheetsResult.notificationStatus === "FAILED") {
      console.error(
        "MAILAPP NOTIFICATION ERROR: Registration saved, but email notification failed."
      );
    } else if (
      sheetsResult.notificationStatus === "NOT_REQUESTED"
    ) {
      console.warn(
        "MAILAPP NOTIFICATION WARNING: Registration saved, but notification was not requested."
      );
    } else {
      console.warn(
        "MAILAPP NOTIFICATION WARNING: Registration saved, but notification status could not be confirmed. Check the Apps Script deployment version."
      );
    }

    // 8. Return successful registration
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
