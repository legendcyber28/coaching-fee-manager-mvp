import Link from 'next/link';
import {indiaPlans} from '../../lib/plans';

const rupees=(paise:number)=>'₹'+(paise/100).toLocaleString('en-IN');
const helpLabel=(code:string)=>code==='standard'?'Optional import/setup help':code==='pro'?'Optional migration/branding help':'';

export const metadata={
  title:'Fee Manager | Plans and pricing',
  description:'Monthly plans for Fee Manager: Starter ₹299, Standard ₹699, Pro ₹1,199. Pay by UPI and enter your UTR; the owner verifies and activates the plan.'
};

export default function Plans(){
  return <main className="public-page">
    <div className="public-shell">
      <nav className="public-nav">
        <Link href="/">₹ Fee Manager</Link>
        <div>
          <Link href="/plans">Plans &amp; pricing</Link>
          <Link href="/guide">Guide / Help</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/">Open app</Link>
        </div>
      </nav>

      <section className="public-hero plan-hero">
        <p className="eyebrow">PLANS &amp; PRICING</p>
        <h1>One monthly price. No card, no auto-debit.</h1>
        <p>Pick the plan that matches how many students you handle. Every plan includes the whole app: fees, payments, pending dues, reports, expenses, attendance, receipts and backup. Prices are in Indian rupees, for one month at a time.</p>
        <Link className="primary" href="/">Sign in to choose a plan</Link>
      </section>

      <section className="public-cards plan-cards" aria-label="Plans">
        {indiaPlans.map(plan=><article key={plan.code}>
          <p className="eyebrow">{plan.name.toUpperCase()}</p>
          <strong className="plan-price">{rupees(plan.monthlyFeePaise)}<small> / month</small></strong>
          <p className="plan-limit">Up to {plan.studentLimit} students</p>
          <p>{plan.features.join(' · ')}</p>
          <small className="plan-help">{plan.optionalHelpPaise?`${helpLabel(plan.code)}: ${rupees(plan.optionalHelpPaise)}`:'No setup fee'}</small>
        </article>)}
      </section>
      <p className="public-note">More than 500 students? Ask for a custom plan at <a href="mailto:devspace786.work@gmail.com">devspace786.work@gmail.com</a>.</p>

      <section>
        <h2>How paying works</h2>
        <ol className="plan-steps">
          <li><b>1. Sign in and pick a plan</b>Sign in with your Google account and open Plans / Purchase in the app.</li>
          <li><b>2. Pay the exact amount by UPI</b>The app shows the amount, the UPI ID and a QR code you can scan from any UPI app. Fee Manager never takes card details.</li>
          <li><b>3. Enter your UTR</b>After paying, type the UPI transaction reference (UTR) in the app. The owner checks the transfer in the bank account and your plan starts. The receipt appears in the app.</li>
        </ol>
      </section>

      <p className="public-note">Each month is a separate payment you approve. Nothing renews automatically, and there is no yearly plan. Questions about a payment? Write to <a href="mailto:devspace786.work@gmail.com">devspace786.work@gmail.com</a>.</p>

      <footer>
        <Link href="/privacy">Privacy policy</Link> · <Link href="/terms">Terms</Link> · <a href="https://github.com/legendcyber28/coaching-fee-manager-mvp">Source code</a>
      </footer>
    </div>
  </main>;
}
