import { planById, siteConfig, whatsappLink } from '@/config/site'
import type { PendingOrder, PlanId } from '@/types'
import { KEYS, storage } from '@/services/storage'
import { sleep } from '@/utils/cn'

export interface CheckoutInput {
  planId: PlanId
  name: string
  email: string
  mobile: string
}

export interface QuickCheckoutInput {
  planId: PlanId
  mobile: string
}

export interface VerifyInput {
  mobile: string
  transactionId: string
  planId: PlanId
}

export interface VerifyResult {
  success: boolean
  demo: boolean
  orderId?: string
}

const normalizeMobile = (mobile: string) => mobile.replace(/[\s\-()]/g, '')
const isValidPkMobile = (mobile: string) => /^(?:\+92|0)?3\d{9}$/.test(normalizeMobile(mobile))

/**
 * All money movement lives here. The UI must never talk to a payment provider
 * directly. When you connect a backend, replace the TODOs with real API calls
 * and keep the same public interface so the UI does not change.
 */
export const paymentService = {
  createOrder(input: CheckoutInput): PendingOrder {
    const plan = planById(input.planId)
    const order: PendingOrder = {
      orderId: `GA-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`,
      planId: plan.id,
      name: input.name.trim(),
      email: input.email.trim(),
      mobile: normalizeMobile(input.mobile),
      amount: plan.price,
      createdAt: new Date().toISOString(),
    }
    storage.session.set(KEYS.pendingOrder, order)
    return order
  },

  getPendingOrder(): PendingOrder | null {
    return storage.session.get<PendingOrder | null>(KEYS.pendingOrder, null)
  },

  /**
   * Starts checkout.
   *
   * TODO (backend): create the order server-side, sign the amount, then return
   * a provider checkout URL. Never trust an amount coming from the browser.
   * TODO (webhook): listen for the JazzCash/IPN callback, verify the signature,
   * and only then mark the subscription as active.
   */
  async startCheckout(input: CheckoutInput): Promise<{ status: 'redirect' | 'demo'; order: PendingOrder }> {
    const order = this.createOrder(input)
    await sleep(300)

    if (siteConfig.jazzcashUrl) {
      // Real redirect. The gateway should return the user to /payment-success.
      window.location.assign(siteConfig.jazzcashUrl)
      return { status: 'redirect', order }
    }

    // Demo mode: no gateway configured. Subscription is activated locally on
    // the success page so the full flow can be tested before going live.
    return { status: 'demo', order }
  },

  /**
   * Manual verification fallback when the gateway redirect is lost.
   *
   * TODO (backend): POST to `/api/payments/verify` with mobile + transaction id.
   * The backend must query JazzCash and return a signed subscription token.
   * The demo implementation below NEVER charges or validates real money.
   */
  async verifyPayment(input: VerifyInput): Promise<VerifyResult> {
    await sleep(1200)
    const mobile = normalizeMobile(input.mobile)

    if (!isValidPkMobile(mobile)) {
      throw new Error('Enter a valid Pakistani mobile number (e.g. 0300 1234567).')
    }
    if (input.transactionId.trim().length < 6) {
      throw new Error('Enter the transaction ID from your JazzCash receipt (at least 6 characters).')
    }

    return {
      success: true,
      demo: !siteConfig.jazzcashUrl,
      orderId: this.getPendingOrder()?.orderId,
    }
  },

  /**
   * One-field checkout used by the fast /landing page: the number is all we ask
   * for up front, matching the carrier-billing flow. Name and email can be
   * collected after activation from the dashboard.
   */
  async startQuickCheckout(input: QuickCheckoutInput): Promise<{ status: 'redirect' | 'demo'; order: PendingOrder }> {
    const plan = planById(input.planId)
    const mobile = normalizeMobile(input.mobile)
    if (!isValidPkMobile(mobile)) {
      throw new Error('Enter a valid JazzCash number (e.g. 0300 1234567).')
    }

    const order: PendingOrder = {
      orderId: `GA-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`,
      planId: plan.id,
      name: '',
      email: '',
      mobile,
      amount: plan.price,
      createdAt: new Date().toISOString(),
    }
    storage.session.set(KEYS.pendingOrder, order)
    await sleep(300)

    if (siteConfig.jazzcashUrl) {
      window.location.assign(siteConfig.jazzcashUrl)
      return { status: 'redirect', order }
    }

    return { status: 'demo', order }
  },

  supportLink: (orderId?: string) =>
    whatsappLink(
      orderId
        ? `Hi GameAura! I need help with payment ${orderId}.`
        : 'Hi GameAura! I need help with my payment.',
    ),
}
