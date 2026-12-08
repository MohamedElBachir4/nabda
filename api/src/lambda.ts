import serverless from "serverless-http";
import { app } from "./app";

const serverlessHandler = serverless(app);

function jsonResponse(statusCode: number, body: Record<string, unknown>) {
  return {
    statusCode,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  };
}

export const handler = async (event: any, context: any) => {
  try {
    if (!process.env.DATABASE_URL) {
      return jsonResponse(500, {
        error: "DATABASE_URL غير مضبوط في Netlify Environment Variables",
      });
    }
    if (!process.env.JWT_SECRET) {
      return jsonResponse(500, {
        error: "JWT_SECRET غير مضبوط في Netlify Environment Variables",
      });
    }
    return await serverlessHandler(event, context);
  } catch (err: any) {
    console.error("Nabda API handler error:", err);
    return jsonResponse(500, {
      error: "Internal server error",
      detail: String(err?.message || err),
    });
  }
};
