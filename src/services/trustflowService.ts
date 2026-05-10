/**
 * TrustFlow Service
 * Integrates with TrustFlow API for threat analysis and security event tracking.
 * Based on: https://trustflowapi.welocalhost.com
 *
 * API Key format: tf_live_* (production) | tf_test_* (sandbox)
 */

const TRUSTFLOW_API_KEY = import.meta.env.VITE_TRUSTFLOW_API_KEY as string;
const TRUSTFLOW_ENDPOINT = import.meta.env.VITE_TRUSTFLOW_ENDPOINT as string;

if (!TRUSTFLOW_API_KEY) {
  console.warn("[TrustFlow] VITE_TRUSTFLOW_API_KEY is not set. Security tracking is disabled.");
}

// ── Types ──────────────────────────────────────────────────────
export type TrustFlowEventType =
  | "user.login"
  | "user.signup"
  | "user.logout"
  | "analysis.started"
  | "analysis.completed"
  | "analysis.failed"
  | "report.downloaded"
  | "idea.validated";

export interface TrustFlowEvent {
  event: TrustFlowEventType;
  userId?: string;
  sessionId?: string;
  metadata?: Record<string, string | number | boolean>;
  timestamp?: string;
}

export interface TrustFlowResponse {
  success: boolean;
  eventId?: string;
  threatLevel?: "none" | "low" | "medium" | "high" | "critical";
  blocked?: boolean;
  message?: string;
}

// ── Core client ────────────────────────────────────────────────

/**
 * Initialised TrustFlow client — mirrors the SDK pattern from the integration guide:
 *   const tf = new TrustFlow({ apiKey, endpoint });
 */
class TrustFlowClient {
  private apiKey: string;
  private endpoint: string;
  private sessionId: string;

  constructor(apiKey?: string, endpoint?: string) {
    this.apiKey = apiKey || "";
    // Default to a safe string to prevent .replace() crashes if env is missing
    const safeEndpoint = endpoint || "http://localhost";
    this.endpoint = safeEndpoint.replace(/\/$/, ""); 
    
    // Generate a lightweight session ID
    this.sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  }

  /**
   * Send a security / analytics event to TrustFlow.
   * Equivalent to: tf.track(event, metadata)
   */
  async track(event: TrustFlowEventType, metadata?: TrustFlowEvent["metadata"], userId?: string): Promise<TrustFlowResponse> {
    if (!this.apiKey) {
      return { success: false, message: "TrustFlow API key not configured." };
    }

    const payload: TrustFlowEvent = {
      event,
      userId,
      sessionId: this.sessionId,
      metadata,
      timestamp: new Date().toISOString(),
    };

    try {
      const response = await fetch(`${this.endpoint}/v1/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
          "X-TrustFlow-SDK": "rest/1.0",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const err = await response.text();
        console.warn(`[TrustFlow] Event "${event}" rejected (${response.status}):`, err);
        return { success: false, message: err };
      }

      const data: TrustFlowResponse = await response.json();
      return data;
    } catch (error) {
      // Non-blocking — never crash the app due to tracking failures
      console.warn("[TrustFlow] Network error, event not sent:", error);
      return { success: false, message: "Network error" };
    }
  }

  /**
   * Analyze an incoming request payload for threats.
   * Equivalent to the Express middleware analysing inbound requests.
   */
  async analyze(payload: Record<string, unknown>): Promise<TrustFlowResponse> {
    if (!this.apiKey) {
      return { success: false, threatLevel: "none" };
    }

    try {
      const response = await fetch(`${this.endpoint}/v1/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
          "X-TrustFlow-SDK": "rest/1.0",
        },
        body: JSON.stringify({ payload, sessionId: this.sessionId }),
      });

      if (!response.ok) {
        return { success: false, threatLevel: "none" };
      }

      return await response.json();
    } catch {
      return { success: false, threatLevel: "none" };
    }
  }
}

// ── Singleton export (mirrors: const tf = new TrustFlow({...})) ─
export const tf = new TrustFlowClient(TRUSTFLOW_API_KEY, TRUSTFLOW_ENDPOINT);

// ── Convenience helpers ─────────────────────────────────────────

/** Track a user login event */
export const trackLogin = (userId: string) =>
  tf.track("user.login", { provider: "supabase" }, userId);

/** Track a user signup event */
export const trackSignup = (userId: string) =>
  tf.track("user.signup", { provider: "supabase" }, userId);

/** Track when an analysis is submitted */
export const trackAnalysisStarted = (userId: string, industry: string, scenario: string) =>
  tf.track("analysis.started", { industry, scenario }, userId);

/** Track successful analysis completion */
export const trackAnalysisCompleted = (userId: string, score: number, classification: string) =>
  tf.track("analysis.completed", { score, classification }, userId);

/** Track analysis failure */
export const trackAnalysisFailed = (userId: string, error: string) =>
  tf.track("analysis.failed", { error }, userId);

/** Track PDF report downloads */
export const trackReportDownload = (userId: string, score: number) =>
  tf.track("report.downloaded", { score }, userId);
