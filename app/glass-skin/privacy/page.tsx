import type { Metadata } from "next";
import { EXTERNAL_LINKS } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";
import LegalPage, { LegalSection, COMPANY } from "@/components/legal-page";

export const metadata: Metadata = pageMetadata({
  title: "Glass Skin Privacy Policy",
  description: "What the Glass Skin skincare app collects, why, who helps us run it, and how to delete your account and data.",
  path: "/glass-skin/privacy",
});

const email = <a href={`mailto:${EXTERNAL_LINKS.email}`}>{EXTERNAL_LINKS.email}</a>;

export default function GlassSkinPrivacyPage() {
  return (
    <LegalPage
      title="Glass Skin Privacy Policy"
      updated="9 December 2026"
      intro={
        <p>
          Glass Skin is a skincare routine app: a short quiz, a photo of your products, a morning and evening routine to tick off, weekly progress photos and an AI skin coach. This page explains what the app collects and why. The short version: your photos and routine are private to you, we never sell your data or show you ads, and you can delete everything from inside the app.
        </p>
      }
    >
      <LegalSection title="Who we are">
        <p>
          Glass Skin is made by Women Lead AI, which is run by <strong>{COMPANY.name}</strong>, a company registered in England and Wales (company number {COMPANY.number}), with its registered office at {COMPANY.address}. We are the &ldquo;controller&rdquo; of the personal data described here.
        </p>
        <p>Questions about your data? Email us at {email}.</p>
      </LegalSection>

      <LegalSection title="What we collect">
        <ul>
          <li><strong>Your account.</strong> If you sign in with Google or Apple, we get your name and email address from them. If you choose &ldquo;Just look around first&rdquo;, you get a guest account with no name or email.</li>
          <li><strong>Your quiz answers</strong>, such as your main skin concern, skin type, whether new products sting and how long a routine you want. Later the app may ask your age range and gender, and, only if you own a retinol, whether you are pregnant or breastfeeding. Every one of these has a &ldquo;Rather not say&rdquo; option.</li>
          <li><strong>Your shelf</strong>: the list of skincare products you own.</li>
          <li><strong>Shelf photos.</strong> When you snap your products, the photo is sent to our AI provider to read the labels. We keep the list of products it finds, not the photo.</li>
          <li><strong>Progress photos</strong> you choose to add each week, with the tags you pick (for example &ldquo;calmer&rdquo; or &ldquo;a bit dry&rdquo;).</li>
          <li><strong>Your routine ticks</strong>: which steps you completed on which day, so we can show your streak.</li>
          <li><strong>Your chats with the AI coach.</strong> Your messages, along with your shelf and quiz answers, are sent to our AI provider so it can reply.</li>
        </ul>
        <p>
          We do not use advertising trackers or analytics SDKs in the app, and we do not access your camera roll beyond the photos you pick.
        </p>
      </LegalSection>

      <LegalSection title="The waitlist">
        <p>
          If you join the waitlist on <a href="https://glassskin.app">glassskin.app</a>, we keep your email address, when you signed up and which link brought you there. We only use it to tell you when Glass Skin launches and to share big updates about the app. We never sell it or share it for anyone else&rsquo;s marketing. Every email has an unsubscribe link, or email {email} and we will delete your address. If you never download the app, we delete the list within 12 months of launch.
        </p>
      </LegalSection>

      <LegalSection title="Skin details and photos">
        <p>
          Information about your skin, photos of your face and whether you are pregnant can reveal things about your health, which the law treats as special category data. We only use them to build your routine, show your progress and answer your questions, and only because you choose to share them with the app. You can delete any of it at any time. The app gives general skincare tips and is not medical advice: for anything worrying, please see a doctor or dermatologist.
        </p>
      </LegalSection>

      <LegalSection title="Why we use it">
        <ul>
          <li><strong>To run the app for you</strong> (making and saving your routine, streak, photos and chats). This is necessary to provide the service you asked for.</li>
          <li><strong>With your explicit consent</strong> for your skin details, pregnancy answer and photos, which you give by choosing to add them. You can withdraw it by deleting them or your account.</li>
          <li><strong>To keep the app safe and working</strong>, for example fixing errors and preventing abuse. This is in our legitimate interests.</li>
        </ul>
        <p>We never sell your data, use it for advertising, or use your photos to train AI models.</p>
      </LegalSection>

      <LegalSection title="Who helps us run the app">
        <ul>
          <li><strong>Supabase</strong> hosts the app&rsquo;s database, sign-in and photo storage, on servers in London. Your progress photos are stored privately: only your account can see them.</li>
          <li><strong>OpenRouter and Anthropic</strong> provide the AI that reads your shelf photos and powers the skin coach. They process your shelf photo or chat message to give an answer and do not use it to train their models.</li>
          <li><strong>Google and Apple</strong>, if you sign in with them.</li>
        </ul>
        <p>
          Some of these providers are based in the United States. Where your data leaves the UK, it is protected by the UK International Data Transfer Addendum or an equivalent safeguard.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep your data while you have an account. When you delete your account, your profile, shelf, routine ticks, chats and progress photos are deleted straight away. Guest accounts you never come back to may be removed after 90 days.
        </p>
      </LegalSection>

      <LegalSection title="Deleting your account">
        <p>
          In the app, go to the <strong>Streak</strong> tab and tap <strong>Delete my account</strong>. This permanently removes your account and everything in it. You can also email {email} and we will do it for you within 30 days.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>
          Under UK data protection law you can ask for a copy of your data, ask us to correct or delete it, object to how we use it, or ask us to send it to you in a portable format. Email {email}. If you are unhappy with how we handle your data, you can complain to the Information Commissioner&rsquo;s Office at <a href="https://ico.org.uk">ico.org.uk</a>.
        </p>
      </LegalSection>

      <LegalSection title="Age">
        <p>Glass Skin is for people aged 16 and over.</p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>If we change this policy in a meaningful way, we will update the date at the top and let you know in the app.</p>
      </LegalSection>
    </LegalPage>
  );
}
