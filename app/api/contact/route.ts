import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const TURNSTILE_TEST_SECRET =
  "1x0000000000000000000000000000000AA";

const TURNSTILE_ACTION = "contact_enquiry";
const MAX_REQUEST_BYTES = 32 * 1024;

const ENQUIRY_TYPES = new Map([
  ["general", "General Enquiry"],
  ["membership", "Membership"],
  ["events", "Events & Activities"],
  ["volunteering", "Volunteering"],
  ["donations", "Donations & Support"],
  ["feedback", "Suggestions & Feedback"],
  ["other", "Other"],
]);

type RateLimiter = {
  limit(options: {
    key: string;
  }): Promise<{ success: boolean }>;
};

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

function errorResponse(
  message: string,
  status: number,
  code: string
) {
  return Response.json(
    {
      success: false,
      code,
      message,
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  try {
    // ============================================
    // 1. CLOUDFLARE RATE LIMITING
    // ============================================

    const buildMode = process.env.UKDBUK_BUILD_MODE;

    if (
      buildMode !== "local" &&
      buildMode !== "production"
    ) {
      throw new Error("Invalid contact API build mode");
    }

    let rateLimiter: RateLimiter | undefined;

    try {
      const { env } = getCloudflareContext();

      rateLimiter = (
        env as {
          MEMBERSHIP_RATE_LIMITER?: RateLimiter;
        }
      ).MEMBERSHIP_RATE_LIMITER;
    } catch {
      // Standalone Next.js local development
      // does not have a Cloudflare Worker context.
    }

    if (rateLimiter) {
      const clientIp = request.headers
        .get("cf-connecting-ip")
        ?.trim();

      const rateLimitKey =
        clientIp ||
        (buildMode === "local"
          ? "local-development"
          : "");

      if (!rateLimitKey) {
        return errorResponse(
          "Unable to verify request origin.",
          503,
          "REQUEST_ORIGIN_UNAVAILABLE"
        );
      }

      const { success } = await rateLimiter.limit({
        key: `contact:${rateLimitKey}`,
      });

      if (!success) {
        return Response.json(
          {
            success: false,
            code: "RATE_LIMIT_EXCEEDED",
            message:
              "Too many enquiry attempts. Please wait one minute and try again.",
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
    } else if (buildMode !== "local") {
      console.error("Contact rate limiter unavailable.");

      return errorResponse(
        "Contact enquiries are temporarily unavailable. Please try again.",
        503,
        "RATE_LIMITER_UNAVAILABLE"
      );
    }

    // ============================================
    // 2. REQUEST SIZE AND FORMAT VALIDATION
    // ============================================

    const payloadTooLarge = () =>
      errorResponse(
        "Your submission is too large.",
        413,
        "PAYLOAD_TOO_LARGE"
      );

    const contentLength =
      request.headers.get("content-length");

    if (contentLength !== null) {
      const declaredLength = Number(contentLength);

      if (
        !/^\d+$/.test(contentLength) ||
        !Number.isSafeInteger(declaredLength)
      ) {
        return errorResponse(
          "Invalid request size.",
          400,
          "INVALID_REQUEST_SIZE"
        );
      }

      if (declaredLength > MAX_REQUEST_BYTES) {
        return payloadTooLarge();
      }
    }

    const contentType =
      request.headers.get("content-type") || "";

    if (
      !/^(multipart\/form-data|application\/x-www-form-urlencoded)(?:\s*;|$)/i.test(
        contentType
      )
    ) {
      return errorResponse(
        "Invalid submission format.",
        415,
        "UNSUPPORTED_CONTENT_TYPE"
      );
    }

    if (!request.body) {
      return errorResponse(
        "Missing submission data.",
        400,
        "MISSING_SUBMISSION"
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
      return errorResponse(
        "Invalid submission data.",
        400,
        "INVALID_FORM_DATA"
      );
    }

    // Accept only expected text fields
    const expectedFields = new Set([
      "fullName",
      "email",
      "phone",
      "enquiryType",
      "message",
      "cf-turnstile-response",
    ]);

    for (const [field, value] of formData.entries()) {
      if (typeof value !== "string") {
        return errorResponse(
          "File uploads are not permitted.",
          400,
          "FILE_UPLOAD_NOT_ALLOWED"
        );
      }

      if (!expectedFields.has(field)) {
        return errorResponse(
          "Unexpected submission field.",
          400,
          "UNEXPECTED_FORM_FIELD"
        );
      }

      if (formData.getAll(field).length !== 1) {
        return errorResponse(
          "Invalid or repeated form fields.",
          400,
          "DUPLICATE_FORM_FIELD"
        );
      }
    }

    // ============================================
    // 3. READ CONTACT FORM DETAILS
    // ============================================

    const fullName =
      formData.get("fullName")?.toString().trim() || "";

    const email =
      formData
        .get("email")
        ?.toString()
        .trim()
        .toLowerCase() || "";

    const phone =
      formData.get("phone")?.toString().trim() || "";

    const enquiryType =
      formData.get("enquiryType")?.toString().trim() || "";

    const message =
      formData.get("message")?.toString().trim() || "";

    const turnstileToken =
      formData
        .get("cf-turnstile-response")
        ?.toString()
        .trim() || "";

    // Telephone number is optional
    if (
      !fullName ||
      !email ||
      !enquiryType ||
      !message
    ) {
      return errorResponse(
        "Please complete all required fields.",
        400,
        "REQUIRED_FIELDS_MISSING"
      );
    }

    // ============================================
    // 4. SERVER-SIDE FIELD VALIDATION
    // ============================================

    const fieldLimits = [
      { label: "Full name", value: fullName, max: 100 },
      { label: "Email address", value: email, max: 254 },
      { label: "Phone number", value: phone, max: 30 },
      { label: "Nature of enquiry", value: enquiryType, max: 30 },
      { label: "Message", value: message, max: 2000 },
    ];

    for (const field of fieldLimits) {
      if (field.value.length > field.max) {
        return errorResponse(
          `${field.label} must not exceed ${field.max} characters.`,
          400,
          "FIELD_TOO_LONG"
        );
      }
    }

    // Convert the permitted enquiry category
    // into its human-readable subject label.
    const subject = ENQUIRY_TYPES.get(enquiryType);

    if (!subject) {
      return errorResponse(
        "Please select a valid nature of enquiry.",
        400,
        "INVALID_ENQUIRY_TYPE"
      );
    }

    // Prevent multiline names
    if (/[\r\n]/.test(fullName)) {
      return errorResponse(
        "Please enter a valid full name.",
        400,
        "INVALID_NAME"
      );
    }

    // Validate email address
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return errorResponse(
        "Please enter a valid email address.",
        400,
        "INVALID_EMAIL"
      );
    }

    // Validate optional UK or international phone number
    let validatedPhone = "";

    if (phone) {
      if (!/^\+?[0-9\s().-]+$/.test(phone)) {
        return errorResponse(
          "Please enter a valid phone number.",
          400,
          "INVALID_PHONE"
        );
      }

      const parsedPhone = parsePhoneNumberFromString(
        phone,
        {
          defaultCountry: "GB",
          extract: false,
        }
      );

      if (!parsedPhone || !parsedPhone.isValid()) {
        return errorResponse(
          "Please enter a valid phone number, including the country code for international numbers.",
          400,
          "INVALID_PHONE"
        );
      }

      validatedPhone = parsedPhone.number;
    }

    // ============================================
    // 5. TURNSTILE SECURITY CONFIGURATION
    // ============================================

    if (
      !turnstileToken ||
      turnstileToken.length > 2048
    ) {
      return errorResponse(
        "Please complete the security verification and try again.",
        400,
        "TURNSTILE_REQUIRED"
      );
    }

    const testMode = process.env.TURNSTILE_TEST_MODE;

    if (
      testMode !== "true" &&
      testMode !== "false"
    ) {
      throw new Error(
        "Invalid Turnstile test mode configuration"
      );
    }

    const isLocalTest = testMode === "true";

    // Never permit dummy verification in production
    if (buildMode === "production" && isLocalTest) {
      throw new Error(
        "Turnstile test mode is prohibited in production"
      );
    }

    const requestHostname =
      new URL(request.url).hostname.toLowerCase();

    const isLocalHostname = [
      "localhost",
      "127.0.0.1",
      "[::1]",
    ].includes(requestHostname);

    if (
      isLocalTest &&
      (buildMode !== "local" || !isLocalHostname)
    ) {
      throw new Error(
        "Turnstile test mode is not permitted here"
      );
    }

    if (
      buildMode === "local" &&
      (!isLocalTest || !isLocalHostname)
    ) {
      throw new Error(
        "Local build configuration is not permitted here"
      );
    }

    const turnstileSecret =
      process.env.TURNSTILE_SECRET_KEY;

    if (!turnstileSecret) {
      throw new Error(
        "Turnstile configuration is missing"
      );
    }

    const isDummySecret =
      /^[123]x0+AA$/.test(turnstileSecret);

    if (
      isLocalTest &&
      turnstileSecret !== TURNSTILE_TEST_SECRET
    ) {
      throw new Error(
        "Invalid local Turnstile test secret"
      );
    }

    if (!isLocalTest && isDummySecret) {
      throw new Error(
        "Turnstile dummy secret is not permitted"
      );
    }

    const allowedHostnames = (
      process.env.TURNSTILE_ALLOWED_HOSTNAMES || ""
    )
      .split(",")
      .map((hostname) =>
        hostname.trim().toLowerCase()
      )
      .filter(Boolean);

    if (
      !isLocalTest &&
      allowedHostnames.length === 0
    ) {
      throw new Error(
        "Turnstile allowed hostnames are missing"
      );
    }

    if (
      !isLocalTest &&
      !allowedHostnames.includes(requestHostname)
    ) {
      console.warn(
        "Unapproved contact request hostname."
      );

      return errorResponse(
        "Security verification failed. Please try again.",
        400,
        "TURNSTILE_FAILED"
      );
    }

    // ============================================
    // 6. VERIFY TURNSTILE WITH CLOUDFLARE
    // ============================================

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
            "Content-Type":
              "application/x-www-form-urlencoded",
          },
          body: verificationBody.toString(),
          cache: "no-store",
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!verificationResponse.ok) {
        throw new Error(
          "Turnstile verification service failed"
        );
      }

      turnstileResult =
        (await verificationResponse.json()) as TurnstileResult;
    } catch {
      console.error(
        "Contact Turnstile verification unavailable."
      );

      return errorResponse(
        "Security verification is temporarily unavailable. Please try again.",
        503,
        "TURNSTILE_UNAVAILABLE"
      );
    }

    if (turnstileResult.success !== true) {
      return errorResponse(
        "Security verification failed or expired. Please try again.",
        400,
        "TURNSTILE_FAILED"
      );
    }

    // Strict production hostname and action verification
    if (!isLocalTest) {
      const verifiedHostname =
        turnstileResult.hostname?.toLowerCase() || "";

      if (
        !allowedHostnames.includes(verifiedHostname) ||
        verifiedHostname !== requestHostname ||
        turnstileResult.action !== TURNSTILE_ACTION
      ) {
        console.warn(
          "Contact Turnstile hostname or action mismatch."
        );

        return errorResponse(
          "Security verification failed. Please try again.",
          400,
          "TURNSTILE_FAILED"
        );
      }
    }

    console.log(
      "Contact Turnstile verification successful."
    );

    // ============================================
    // 7. LOCAL DEVELOPMENT SAFEGUARD
    // ============================================

    // Local testing must not write to the real
    // spreadsheet or send notification emails.
    if (isLocalTest) {
      console.log(
        "Local contact form simulation completed."
      );

      return Response.json(
        {
          success: true,
          simulated: true,
          message:
            "Local test successful. No enquiry has been stored or emailed.",
        },
        {
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // ============================================
    // 8. GOOGLE APPS SCRIPT CONFIGURATION
    // ============================================

    const sheetsUrl =
      process.env.GOOGLE_SHEETS_WEB_APP_URL;

    const sheetsSecret =
      process.env.GOOGLE_SHEETS_API_SECRET;

    if (!sheetsUrl || !sheetsSecret) {
      throw new Error(
        "Google Sheets configuration is missing"
      );
    }

    // Spreadsheet formula protection is applied
    // by the deployed Apps Script safeCell function.

    // ============================================
    // 9. SAVE CONTACT ENQUIRY
    // ============================================

    const sheetsResponse = await fetch(sheetsUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        requestType: "contact",
        fullName,
        email,
        phone: validatedPhone,
        subject,
        message,
        apiSecret: sheetsSecret,
        sendNotification: true,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });

    if (!sheetsResponse.ok) {
      throw new Error(
        "Google Sheets contact request failed"
      );
    }

    const sheetsResult =
      (await sheetsResponse.json()) as SheetsResult;

    if (sheetsResult.success !== true) {
      throw new Error(
        "Google Sheets did not confirm the enquiry"
      );
    }

    console.log(
      "Contact enquiry saved successfully."
    );

    // ============================================
    // 10. CHECK EMAIL NOTIFICATION STATUS
    // ============================================

    // Notification failure must not invalidate
    // an enquiry that has already been saved.

    if (
      sheetsResult.notificationSent === true &&
      sheetsResult.notificationStatus === "SENT"
    ) {
      console.log(
        "Contact notification email sent via Google MailApp."
      );
    } else {
      console.warn(
        "Contact enquiry saved, but email notification was not confirmed."
      );
    }

    // ============================================
    // 11. RETURN SUCCESSFUL RESPONSE
    // ============================================

    return Response.json(
      {
        success: true,
        message:
          "Thank you for contacting UKDBUK. Your enquiry has been received successfully.",
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } catch {
    // Do not log personal details or credentials
    console.error(
      "UKDBUK contact enquiry processing failed."
    );

    return errorResponse(
      "We could not confirm receipt of your enquiry. Please contact us by email if the problem continues.",
      500,
      "CONTACT_ERROR"
    );
  }
}
