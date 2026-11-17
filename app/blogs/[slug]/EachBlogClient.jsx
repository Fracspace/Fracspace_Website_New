"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import dynamic from "next/dynamic";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { 
  Calendar, 
  Clock, 
  Share2, 
  Check, 
  Copy, 
  ChevronRight, 
  ArrowLeft, 
  Bookmark, 
  Sparkles, 
  ExternalLink,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  List,
  User,
  Phone,
  Mail,
  MessageSquare,
  PhoneCall,
  Loader2,
  AlertCircle,
  CheckCircle2
} from "lucide-react";
import { useDownloadApp } from "@/context/DownloadAppContext";
import { blogTopics } from "@/data/blogsData";
import { sendOtpApi, verifyOtpApi } from "@/utils/otpService";

const OtpModal = dynamic(() => import("@/components/ui/OtpModal"), { ssr: false });

const ENQUIRY_API = "https://apitest.fracspace.com/api/v1/webApi/enquiryFormRegardingCoownership";

function CoOwnershipEnquiryCard({
  isMobileInline = false,
  form,
  setForm,
  submitting,
  submitted,
  onResetSubmitted,
  error,
  setError,
  onPhoneChange,
  onSubmit,
  isOtpLoadingForThis,
  idPrefix
}) {
  return (
    <div
      className={
        isMobileInline
          ? "block lg:hidden my-8 bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#D4E2F5] shadow-xl shadow-[#0B2452]/8 relative overflow-hidden transition-all hover:border-[#BACFEA]"
          : "bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#D4E2F5] shadow-xl shadow-[#0B2452]/8 relative overflow-hidden transition-all hover:border-[#BACFEA]"
      }
    >
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#071A38] via-[#0B2452] to-[#16418C]"></div>

      <div className="mb-3.5 pt-0.5">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#16418C] text-[10px] sm:text-[11px] font-bold tracking-wider uppercase mb-1.5 border border-[#D5E4F9]">
          <Sparkles className="w-3 h-3 text-amber-500" />
          <span>Curated Opportunities</span>
        </span>
        <h3 className="font-jakarta text-base sm:text-lg lg:text-xl font-bold text-[#0B2452] leading-snug">
          Explore Co-Ownership Opportunities
        </h3>
        <p className="text-[11px] sm:text-xs text-[#5C6B8A] mt-1 leading-relaxed">
          Get verified fractional assets, rental yields & transparent legal structures.
        </p>
      </div>

      {submitted ? (
        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-xs flex flex-col gap-2.5 border border-emerald-200">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-emerald-950">Verified Enquiry Received!</p>
              <p className="text-emerald-700 mt-0.5 leading-relaxed text-[11px] sm:text-xs">
                We have received your verified enquiry. A Fracspace investment specialist will connect with you shortly.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetSubmitted}
            className="text-xs font-semibold text-[#0B2452] underline underline-offset-2 self-start cursor-pointer mt-1"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          {error && (
            <div className="p-2.5 bg-red-50 text-red-600 rounded-xl text-xs flex items-center gap-2 border border-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">
              NAME
            </label>
            <input
              type="text"
              name={`${idPrefix}Name`}
              placeholder="Enter Your Name"
              value={form.name}
              onChange={(e) => {
                setError("");
                setForm((prev) => ({ ...prev, name: e.target.value }));
              }}
              required
              className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-[#D5DFEE] hover:border-[#BACFEA] focus:border-[#0B2452] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0B2452]/10 transition outline-none text-xs sm:text-sm text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">
              CONTACT NUMBER *
            </label>
            <div className="relative">
              <PhoneInput
                country={"in"}
                value={form.contact ? form.contact.replace(/^\+/, "") : ""}
                onChange={onPhoneChange}
                enableSearch={true}
                searchPlaceholder="Search country..."
                inputProps={{
                  required: true,
                  name: `${idPrefix}PhoneNumber`,
                  id: `${idPrefix}PhoneNumber`
                }}
                inputStyle={{
                  width: "100%",
                  height: "42px",
                  fontSize: "0.8125rem",
                  backgroundColor: "#F8FAFC",
                  borderColor: "#D5DFEE",
                  borderRadius: "0.75rem",
                  color: "#1F2937",
                  fontFamily: "inherit"
                }}
                buttonStyle={{
                  backgroundColor: "#F8FAFC",
                  borderColor: "#D5DFEE",
                  borderTopLeftRadius: "0.75rem",
                  borderBottomLeftRadius: "0.75rem"
                }}
                dropdownStyle={{
                  borderRadius: "0.75rem",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                  zIndex: 50
                }}
              />
            </div>
          </div>

          <div>
            <label className="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              name={`${idPrefix}Email`}
              placeholder="Enter Your Email ID"
              value={form.email}
              onChange={(e) => {
                setError("");
                setForm((prev) => ({ ...prev, email: e.target.value }));
              }}
              className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-[#D5DFEE] hover:border-[#BACFEA] focus:border-[#0B2452] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0B2452]/10 transition outline-none text-xs sm:text-sm text-gray-800 font-medium"
            />
          </div>

          <div>
            <label className="block text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-1">
              MESSAGE (OPTIONAL)
            </label>
            <input
              type="text"
              name={`${idPrefix}Message`}
              placeholder="Enter your message or investment query (optional)"
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-[#D5DFEE] hover:border-[#BACFEA] focus:border-[#0B2452] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#0B2452]/10 transition outline-none text-xs sm:text-sm text-gray-800 font-medium"
            />
          </div>

          <div className="flex items-start gap-2 pt-0.5">
            <input
              type="checkbox"
              id={`${idPrefix}Agree`}
              name={`${idPrefix}AgreeToContact`}
              checked={form.agreeToContact}
              onChange={(e) => setForm((prev) => ({ ...prev, agreeToContact: e.target.checked }))}
              required
              className="w-3.5 h-3.5 border-gray-300 rounded text-blue-900 focus:ring-blue-900/25 mt-0.5 cursor-pointer accent-[#021265]"
            />
            <label htmlFor={`${idPrefix}Agree`} className="text-[10px] sm:text-[10.5px] text-gray-500 leading-snug cursor-pointer select-none">
              By submitting your contact details, you authorize Fracspace and its representatives to contact you.
            </label>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting || isOtpLoadingForThis}
              className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-gradient-to-r from-[#071A38] via-[#0B2452] to-[#16418C] hover:opacity-95 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-[#0B2452]/20 transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isOtpLoadingForThis ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending OTP...</span>
                </>
              ) : submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Submit Request</span>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function EachBlogClient({ post, relatedPosts }) {
  const { openDownloadModal } = useDownloadApp();
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const [leadForm, setLeadForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadError, setLeadError] = useState("");

  // Shared OTP Verification state
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpSource, setOtpSource] = useState(null); // "lead" | "sidebar" | "incontent"
  const [otpActivePhone, setOtpActivePhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState("");
  const [otpError, setOtpError] = useState("");
  const [timer, setTimer] = useState(0);

  // Countdown timer for OTP resend
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const executeLeadSubmit = async () => {
    setLeadSubmitting(true);
    setLeadError("");

    const cleanDigits = leadForm.phone.replace(/\D/g, "");
    const cleanPhone = cleanDigits.startsWith("91") && cleanDigits.length > 10 ? cleanDigits.slice(2) : cleanDigits;
    const fullPhone = leadForm.phone.startsWith("+") ? leadForm.phone : `+91 ${cleanPhone}`;

    const payload = {
      name: leadForm.name.trim(),
      email: leadForm.email.trim(),
      phoneNumber: cleanPhone,
      phone: fullPhone,
      contact: fullPhone,
      countryCode: "+91",
      message: `[Blog Callback: ${post.title}] ${leadForm.message.trim() || "User requested a callback / know more via the blog page"}`,
      agreeToContact: true
    };

    console.log("🚀 [Blog Callback Form] Submitting payload to:", ENQUIRY_API);
    console.log("📋 [Blog Callback Form] Payload:", payload);

    try {
      const response = await axios.post(
        ENQUIRY_API,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "Fracspace@2024"
          }
        }
      );
      console.log("✅ [Blog Callback Form] Submitted successfully:", response.data);
      setLeadSubmitted(true);
      setLeadForm({ name: "", phone: "", email: "", message: "" });
      setOtp("");
      setShowOtpModal(false);
    } catch (err) {
      console.error("❌ [Blog Callback Form] Submission error:", err.response?.data || err.message || err);
      setLeadError(err.response?.data?.message || "Failed to submit request. Please try again.");
    } finally {
      setLeadSubmitting(false);
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setLeadError("");

    if (!leadForm.name.trim()) {
      setLeadError("Please enter your name.");
      return;
    }

    const cleanDigits = leadForm.phone.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      setLeadError("Please enter a valid 10-digit phone number.");
      return;
    }

    const cleanPhone = cleanDigits.startsWith("91") && cleanDigits.length > 10 ? cleanDigits.slice(2) : cleanDigits;
    const fullContact = cleanPhone.length === 10 ? `+91${cleanPhone}` : (leadForm.phone.startsWith("+") ? leadForm.phone : `+${cleanDigits}`);
    const isIndian = fullContact.startsWith("+91") || cleanDigits.length === 10;

    if (isIndian) {
      if (cleanPhone.length !== 10) {
        setLeadError("Please enter a valid 10-digit Indian mobile number.");
        return;
      }

      setOtpSource("lead");
      setOtpActivePhone(fullContact);
      setOtpLoading(true);
      setOtpError("");
      setResendSuccess("");
      setOtp("");

      try {
        await sendOtpApi(fullContact);
        setTimer(30);
        setShowOtpModal(true);
      } catch (err) {
        console.error("Send OTP error:", err);
        setLeadError(err.message || "Failed to send verification OTP. Please check your mobile number.");
      } finally {
        setOtpLoading(false);
      }
      return;
    }

    // International numbers: submit directly
    await executeLeadSubmit();
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Sidebar Sticky Enquiry Form State
  const [sidebarForm, setSidebarForm] = useState({
    name: "",
    contact: "",
    countryCode: "+91",
    phoneNumber: "",
    email: "",
    message: "",
    agreeToContact: true
  });
  const [sidebarSubmitting, setSidebarSubmitting] = useState(false);
  const [sidebarSubmitted, setSidebarSubmitted] = useState(false);
  const [sidebarError, setSidebarError] = useState("");

  const handleSidebarPhoneChange = (value, country) => {
    const dialCode = country?.dialCode || "91";
    const cleanDigits = (value || "").replace(/\D/g, "");
    const phone = cleanDigits.startsWith(dialCode) ? cleanDigits.slice(dialCode.length) : cleanDigits;
    const formattedContact = value ? (value.startsWith("+") ? value : `+${value}`) : "";
    const countryCode = `+${dialCode}`;

    setSidebarError("");
    setSidebarForm((prev) => ({
      ...prev,
      contact: formattedContact,
      countryCode: countryCode,
      phoneNumber: phone
    }));
  };

  const executeSidebarSubmit = async () => {
    setSidebarSubmitting(true);
    setSidebarError("");

    const cleanPhone = (sidebarForm.phoneNumber || "").trim().replace(/\D/g, "");
    const fullContact = sidebarForm.contact || `${sidebarForm.countryCode} ${cleanPhone}`;

    const payload = {
      name: sidebarForm.name.trim(),
      email: sidebarForm.email.trim(),
      phoneNumber: cleanPhone,
      phone: fullContact,
      contact: fullContact,
      countryCode: sidebarForm.countryCode,
      message: `[Blog Sidebar Enquiry: ${post.title}] ${sidebarForm.message.trim() || "User requested information / callback via blog sidebar form"}`,
      agreeToContact: sidebarForm.agreeToContact
    };

    console.log("🚀 [Blog Sidebar Form] Submitting payload to:", ENQUIRY_API);
    console.log("📋 [Blog Sidebar Form] Payload:", payload);

    try {
      const response = await axios.post(ENQUIRY_API, payload, {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "Fracspace@2024"
        }
      });
      console.log("✅ [Blog Sidebar Form] Submitted successfully:", response.data);
      setSidebarSubmitted(true);
      setInContentSubmitted(true);
      setSidebarForm({
        name: "",
        contact: "",
        countryCode: "+91",
        phoneNumber: "",
        email: "",
        message: "",
        agreeToContact: true
      });
      setOtp("");
      setShowOtpModal(false);
    } catch (err) {
      console.error("❌ [Blog Sidebar Form] Submission error:", err.response?.data || err.message || err);
      setSidebarError(err.response?.data?.message || err.message || "Failed to submit enquiry. Please try again.");
    } finally {
      setSidebarSubmitting(false);
    }
  };

  const handleSidebarSubmit = async (e) => {
    e.preventDefault();
    setSidebarError("");

    if (!sidebarForm.name.trim()) {
      setSidebarError("Please enter your name.");
      return;
    }

    const cleanPhone = (sidebarForm.phoneNumber || "").trim().replace(/\D/g, "");
    if (!cleanPhone) {
      setSidebarError("Please enter your contact number.");
      return;
    }

    const isIndian =
      sidebarForm.countryCode === "+91" ||
      (sidebarForm.contact ? sidebarForm.contact.startsWith("+91") || sidebarForm.contact.startsWith("91") : true);

    if (isIndian) {
      if (cleanPhone.length !== 10) {
        setSidebarError("Please enter a valid 10-digit Indian mobile number.");
        return;
      }

      const fullContact = sidebarForm.contact || `+91${cleanPhone}`;
      setOtpSource("sidebar");
      setOtpActivePhone(fullContact);
      setOtpLoading(true);
      setOtpError("");
      setResendSuccess("");
      setOtp("");

      try {
        await sendOtpApi(fullContact);
        setTimer(30);
        setShowOtpModal(true);
      } catch (err) {
        console.error("Send OTP error:", err);
        setSidebarError(err.message || "Failed to send verification OTP. Please check your mobile number.");
      } finally {
        setOtpLoading(false);
      }
      return;
    }

    // International numbers: submit directly
    await executeSidebarSubmit();
  };

  // Mobile In-Content Enquiry Form State (~40% reading progress)
  const [inContentForm, setInContentForm] = useState({
    name: "",
    contact: "",
    countryCode: "+91",
    phoneNumber: "",
    email: "",
    message: "",
    agreeToContact: true
  });
  const [inContentSubmitting, setInContentSubmitting] = useState(false);
  const [inContentSubmitted, setInContentSubmitted] = useState(false);
  const [inContentError, setInContentError] = useState("");

  const handleInContentPhoneChange = (value, country) => {
    const dialCode = country?.dialCode || "91";
    const cleanDigits = (value || "").replace(/\D/g, "");
    const phone = cleanDigits.startsWith(dialCode) ? cleanDigits.slice(dialCode.length) : cleanDigits;
    const formattedContact = value ? (value.startsWith("+") ? value : `+${value}`) : "";
    const countryCode = `+${dialCode}`;

    setInContentError("");
    setInContentForm((prev) => ({
      ...prev,
      contact: formattedContact,
      countryCode: countryCode,
      phoneNumber: phone
    }));
  };

  const executeInContentSubmit = async () => {
    setInContentSubmitting(true);
    setInContentError("");

    const cleanPhone = (inContentForm.phoneNumber || "").trim().replace(/\D/g, "");
    const fullContact = inContentForm.contact || `${inContentForm.countryCode} ${cleanPhone}`;

    const payload = {
      name: inContentForm.name.trim(),
      email: inContentForm.email.trim(),
      phoneNumber: cleanPhone,
      phone: fullContact,
      contact: fullContact,
      countryCode: inContentForm.countryCode,
      message: `[Blog Mobile In-Content Enquiry: ${post.title}] ${inContentForm.message.trim() || "User requested information / callback via mobile in-content blog form"}`,
      agreeToContact: inContentForm.agreeToContact
    };

    console.log("🚀 [Blog In-Content Form] Submitting payload to:", ENQUIRY_API);
    console.log("📋 [Blog In-Content Form] Payload:", payload);

    try {
      const response = await axios.post(ENQUIRY_API, payload, {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "Fracspace@2024"
        }
      });
      console.log("✅ [Blog In-Content Form] Submitted successfully:", response.data);
      setInContentSubmitted(true);
      setSidebarSubmitted(true);
      setInContentForm({
        name: "",
        contact: "",
        countryCode: "+91",
        phoneNumber: "",
        email: "",
        message: "",
        agreeToContact: true
      });
      setOtp("");
      setShowOtpModal(false);
    } catch (err) {
      console.error("❌ [Blog In-Content Form] Submission error:", err.response?.data || err.message || err);
      setInContentError(err.response?.data?.message || err.message || "Failed to submit enquiry. Please try again.");
    } finally {
      setInContentSubmitting(false);
    }
  };

  const handleInContentSubmit = async (e) => {
    e.preventDefault();
    setInContentError("");

    if (!inContentForm.name.trim()) {
      setInContentError("Please enter your name.");
      return;
    }

    const cleanPhone = (inContentForm.phoneNumber || "").trim().replace(/\D/g, "");
    if (!cleanPhone) {
      setInContentError("Please enter your contact number.");
      return;
    }

    const isIndian =
      inContentForm.countryCode === "+91" ||
      (inContentForm.contact ? inContentForm.contact.startsWith("+91") || inContentForm.contact.startsWith("91") : true);

    if (isIndian) {
      if (cleanPhone.length !== 10) {
        setInContentError("Please enter a valid 10-digit Indian mobile number.");
        return;
      }

      const fullContact = inContentForm.contact || `+91${cleanPhone}`;
      setOtpSource("incontent");
      setOtpActivePhone(fullContact);
      setOtpLoading(true);
      setOtpError("");
      setResendSuccess("");
      setOtp("");

      try {
        await sendOtpApi(fullContact);
        setTimer(30);
        setShowOtpModal(true);
      } catch (err) {
        console.error("Send OTP error:", err);
        setInContentError(err.message || "Failed to send verification OTP. Please check your mobile number.");
      } finally {
        setOtpLoading(false);
      }
      return;
    }

    // International numbers: submit directly
    await executeInContentSubmit();
  };

  const resetBothForms = () => {
    setSidebarSubmitted(false);
    setInContentSubmitted(false);
    setSidebarForm({
      name: "",
      contact: "",
      countryCode: "+91",
      phoneNumber: "",
      email: "",
      message: "",
      agreeToContact: true
    });
    setInContentForm({
      name: "",
      contact: "",
      countryCode: "+91",
      phoneNumber: "",
      email: "",
      message: "",
      agreeToContact: true
    });
  };

  const isEnquirySubmitted = sidebarSubmitted || inContentSubmitted;

  // Calculate insertion point for in-content enquiry form on mobile (~40% through the blog content)
  const targetIndex = Math.floor((post.content?.length || 0) * 0.4);
  let inContentFormIndex = (post.content || []).findIndex(
    (block, i) => i >= targetIndex && (block.type === "heading" || block.type === "subheading")
  );
  if (inContentFormIndex === -1) {
    inContentFormIndex = targetIndex;
  }

  const handleVerifyOtp = async () => {
    const cleanOtp = otp.trim();
    if (!cleanOtp || cleanOtp.length !== 6) {
      setOtpError("Please enter a valid 6-digit OTP.");
      return;
    }

    setOtpLoading(true);
    setOtpError("");

    try {
      const res = await verifyOtpApi(otpActivePhone, cleanOtp);
      if (res && res.success !== false) {
        setShowOtpModal(false);
        if (otpSource === "lead") {
          await executeLeadSubmit();
        } else if (otpSource === "incontent") {
          await executeInContentSubmit();
        } else {
          await executeSidebarSubmit();
        }
      } else {
        setOtpError(res?.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      console.error("Verify OTP error:", err);
      setOtpError(err.message || "Invalid OTP. Please try again.");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0 || resendLoading || !otpActivePhone) return;
    setResendLoading(true);
    setOtpError("");
    setResendSuccess("");

    try {
      await sendOtpApi(otpActivePhone);
      setTimer(30);
      setResendSuccess("A new OTP has been sent successfully!");
      setTimeout(() => setResendSuccess(""), 4000);
    } catch (err) {
      console.error("Resend OTP error:", err);
      setOtpError(err.message || "Failed to resend OTP.");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="w-full bg-white font-manrope">
      
      {/* Top Breadcrumbs & Header Section */}
      <header className="bg-gradient-to-b from-[#071A38] via-[#0B2452] to-[#0E2C68] text-white pt-10 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 80px)"
          }}
        ></div>

        <div className="relative max-w-[1240px] mx-auto">
          
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#A9BDE2] mb-6 flex-wrap">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <Link href="/blogs" className="hover:text-white transition">Blogs</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-[#8FB4FF] font-semibold">{post.tag}</span>
          </nav>

          {/* Tag & Metadata Bar */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-[#16418C] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/10 shadow-xs">
              {post.tag}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-[#A9BDE2]">
              <Calendar className="w-3.5 h-3.5" />
              <time dateTime={post.date}>{post.date}</time>
            </div>
            <span className="text-white/30">•</span>
            <div className="flex items-center gap-1.5 text-xs text-[#A9BDE2]">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Article Title */}
          <h1 className="font-jakarta text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mb-6">
            {post.title}
          </h1>

          {/* Excerpt Subtitle */}
          <p className="text-sm sm:text-lg text-[#B7C6E4] leading-relaxed max-w-3xl mb-8">
            {post.excerpt}
          </p>

          {/* Horizontal Callback & Lead Form */}
          <div className="pt-6 border-t border-white/15">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                  <span className="text-xs sm:text-sm font-bold tracking-wide uppercase text-amber-300">
                    Know More About Fractional Ownership
                  </span>
                  <span className="text-xs text-[#B7C6E4] hidden sm:inline">
                    — Request a quick callback
                  </span>
                </div>
                <span className="text-[11px] text-[#A9BDE2]/80 hidden md:inline">
                  Direct advisor callback • No spam
                </span>
              </div>

              {leadSubmitted ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2.5 px-3.5 bg-emerald-950/50 border border-emerald-500/40 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-white">
                        Thank you, {leadForm.name}! Your request has been received.
                      </p>
                      <p className="text-[11px] sm:text-xs text-emerald-200">
                        An investment specialist will call you shortly on {leadForm.phone}.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLeadSubmitted(false);
                      setLeadForm({ name: "", phone: "", email: "", message: "" });
                    }}
                    className="text-xs text-[#A9BDE2] hover:text-white underline underline-offset-2 self-start sm:self-auto cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-2">
                  <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
                    {/* Name Input */}
                    <div className="relative flex-1 min-w-0">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="Your Name *"
                        value={leadForm.name}
                        onChange={(e) => {
                          setLeadError("");
                          setLeadForm((prev) => ({ ...prev, name: e.target.value }));
                        }}
                        className="w-full bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xs"
                      />
                    </div>

                    {/* Phone Input */}
                    <div className="relative flex-1 min-w-0">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number *"
                        value={leadForm.phone}
                        onChange={(e) => {
                          setLeadError("");
                          setLeadForm((prev) => ({ ...prev, phone: e.target.value }));
                        }}
                        className="w-full bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xs"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="relative flex-1 min-w-0">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={leadForm.email}
                        onChange={(e) => {
                          setLeadError("");
                          setLeadForm((prev) => ({ ...prev, email: e.target.value }));
                        }}
                        className="w-full bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xs"
                      />
                    </div>

                    {/* Message Input (Optional) */}
                    <div className="relative flex-1 min-w-0">
                      <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Message (Optional)"
                        value={leadForm.message}
                        onChange={(e) => setLeadForm((prev) => ({ ...prev, message: e.target.value }))}
                        className="w-full bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm pl-10 pr-3.5 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-xs"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={leadSubmitting || (otpLoading && otpSource === "lead")}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 active:scale-[0.98] text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      {leadSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (otpLoading && otpSource === "lead") ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending OTP...</span>
                        </>
                      ) : (
                        <>
                          <PhoneCall className="w-4 h-4" />
                          <span>Request Callback</span>
                        </>
                      )}
                    </button>
                  </div>

                  {leadError && (
                    <p className="text-xs text-rose-300 font-medium pt-1">{leadError}</p>
                  )}
                </form>
              )}
            </div>
          </div>

        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        
        {/* Featured Hero Image */}
        <figure className="relative w-full aspect-[16/9] max-h-[500px] rounded-3xl overflow-hidden border border-[#E7EBF2] shadow-xl mb-12 bg-[#EEF2F8]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
          <figcaption className="absolute bottom-4 right-4 bg-[#0B2452]/90 backdrop-blur-xs text-white text-[11px] font-semibold px-3.5 py-1.5 rounded-full shadow-md">
            Fracspace Insights
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Main Article Body (7 Columns) */}
          <article className="lg:col-span-7 xl:col-span-7 space-y-8 text-[#334155] leading-relaxed">
            
            {/* Key Takeaways Callout Card */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <section aria-label="Key Takeaways" className="bg-gradient-to-br from-[#F1F5FB] to-[#E8F0FE] border border-[#C5D7F2] rounded-2xl p-6 sm:p-8 shadow-xs">
                <div className="flex items-center gap-2.5 text-[#0B2452] font-jakarta font-bold text-base sm:text-lg mb-4">
                  <div className="p-2 rounded-xl bg-[#0B2452] text-white">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <span>Key Takeaways</span>
                </div>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#1E293B] leading-relaxed">
                      <span className="w-2 h-2 rounded-full bg-[#16418C] mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Dynamic Body Content Blocks */}
            <div className="space-y-6 pt-2 font-dm">
              {post.content.map((block, idx) => {
                const isTargetForInContentForm = idx === inContentFormIndex;

                let blockContent = null;
                if (block.type === "heading") {
                  blockContent = (
                    <h2
                      id={block.id}
                      className="font-jakarta text-xl sm:text-2xl font-bold text-[#14203A] pt-6 pb-2 border-b border-[#E7EBF2] scroll-mt-24"
                    >
                      {block.text}
                    </h2>
                  );
                } else if (block.type === "subheading") {
                  blockContent = (
                    <h3
                      id={block.id}
                      className="font-jakarta text-lg sm:text-xl font-bold text-[#0B2452] pt-4 pb-1 scroll-mt-24"
                    >
                      {block.text}
                    </h3>
                  );
                } else if (block.type === "paragraph") {
                  blockContent = (
                    <p className="text-sm sm:text-base text-[#475569] leading-8 font-light">
                      {block.text}
                    </p>
                  );
                } else if (block.type === "quote") {
                  blockContent = (
                    <blockquote
                      className="my-6 p-6 sm:p-7 rounded-2xl bg-[#0B2452] text-white border-l-4 border-[#6E9BFF] shadow-md"
                    >
                      <p className="font-jakarta text-base sm:text-lg font-semibold italic leading-relaxed text-white/95">
                        “{block.text}”
                      </p>
                      {block.author && (
                        <cite className="block font-mono-plex text-xs text-[#8FB4FF] not-italic mt-3 tracking-wide uppercase">
                          — {block.author}
                        </cite>
                      )}
                    </blockquote>
                  );
                } else if (block.type === "image") {
                  const propertyLink =
                    block.propertyLink ||
                    (block.tag === "Kerala Asset" || (block.alt && block.alt.includes("Alleppey"))
                      ? "/properties?property=alleppey#property-alleppey"
                      : block.tag === "Karnataka Asset" || (block.alt && block.alt.includes("Manipal"))
                      ? "/properties?property=manipal#property-manipal"
                      : null);

                  blockContent = (
                    <figure className="my-8 rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md bg-[#F8FAFC]">
                      <div className="relative aspect-[16/9] w-full bg-[#EEF2F8] group">
                        <Image
                          src={block.src}
                          alt={block.alt || "Fracspace Blog Property Visual"}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        {block.tag && (
                          <span className="absolute top-3 left-3 bg-[#0B2452]/90 backdrop-blur-xs text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs">
                            {block.tag}
                          </span>
                        )}
                        {propertyLink && (
                          <Link
                            href={propertyLink}
                            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B2452]/95 hover:bg-[#16418C] text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-xs border border-white/20 transition-all hover:scale-105 cursor-pointer z-10"
                          >
                            <span>Know More</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                      {block.caption && (
                        <figcaption className="p-3.5 bg-white text-xs text-[#5C6B8A] italic text-center border-t border-[#E2E8F0] font-sans">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                } else if (block.type === "table") {
                  blockContent = (
                    <div className="my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] shadow-xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#0B2452] text-white">
                          <tr>
                            {block.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-4 sm:px-6 py-3.5 font-jakarta font-bold text-xs uppercase tracking-wider">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] bg-white">
                          {block.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={`px-4 sm:px-6 py-3.5 ${cIdx === 0 ? "font-bold text-[#0B2452]" : "text-[#475569]"}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                } else if (block.type === "callout") {
                  blockContent = (
                    <div
                      className="my-6 p-6 rounded-2xl bg-gradient-to-br from-[#F0F5FF] to-[#E9F0FE] border-l-4 border-[#16418C] shadow-xs space-y-2.5"
                    >
                      {block.title && (
                        <h4 className="font-jakarta font-bold text-sm sm:text-base text-[#0B2452] flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#16418C]" />
                          <span>{block.title}</span>
                        </h4>
                      )}
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                        {block.text}
                      </p>
                      {block.details && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                          {block.details.map((d, dIdx) => (
                            <div key={dIdx} className="bg-white p-3 rounded-xl border border-[#D5E2F7] shadow-2xs">
                              <div className="text-[10px] text-[#64748B] font-semibold uppercase">{d.label}</div>
                              <div className="text-xs sm:text-sm font-bold text-[#0B2452] mt-0.5">{d.value}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                } else if (block.type === "propertyCard") {
                  const propertyLink =
                    block.propertyLink ||
                    (block.name?.includes("Alleppey")
                      ? "/properties?property=alleppey#property-alleppey"
                      : block.name?.includes("Manipal")
                      ? "/properties?property=manipal#property-manipal"
                      : "/properties");

                  blockContent = (
                    <div
                      className="my-8 bg-gradient-to-br from-[#F8FAFC] to-[#EEF4FF] border border-[#C9DCF8] rounded-3xl p-6 sm:p-7 shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                    >
                      <div className="md:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xs bg-[#E2E8F0]">
                        <Image
                          src={block.image}
                          alt={block.name}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-[#0B2452] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                          {block.location}
                        </span>
                      </div>
                      <div className="md:col-span-7 flex flex-col justify-between space-y-3">
                        <div>
                          <span className="font-mono-plex text-[10px] uppercase tracking-widest text-[#16418C] font-semibold">
                            Fracspace Property Spotlight
                          </span>
                          <h4 className="font-jakarta text-lg sm:text-xl font-bold text-[#0B2452] mt-0.5">
                            {block.name}
                          </h4>
                          <p className="text-xs text-[#5C6B8A] leading-relaxed mt-1">
                            {block.description}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 py-1">
                          <div className="bg-white px-3 py-2 rounded-xl border border-[#D8E4F7]">
                            <span className="text-[10px] text-[#7B8AA8] uppercase font-semibold">Starting From</span>
                            <div className="text-xs sm:text-sm font-bold text-[#0B2452]">{block.ticketSize}</div>
                          </div>
                          <div className="bg-white px-3 py-2 rounded-xl border border-[#D8E4F7]">
                            <span className="text-[10px] text-[#7B8AA8] uppercase font-semibold">Asset Type</span>
                            <div className="text-xs sm:text-sm font-bold text-[#16418C] truncate">{block.type}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 pt-1">
                          <Link
                            href={propertyLink}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B2452] hover:bg-[#16418C] text-white text-xs font-bold rounded-full transition shadow-xs cursor-pointer"
                          >
                            <span>Know More</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={openDownloadModal}
                            className="px-4 py-2 bg-white hover:bg-[#EEF4FF] border border-[#16418C]/30 text-[#0B2452] text-xs font-semibold rounded-full transition cursor-pointer"
                          >
                            Download App
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                } else if (block.type === "statsGrid") {
                  blockContent = (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6">
                      {block.stats.map((st, sIdx) => (
                        <div
                          key={sIdx}
                          className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-2xl text-center shadow-xs"
                        >
                          <div className="font-jakarta text-xl sm:text-2xl font-extrabold text-[#0B2452]">
                            {st.value}
                          </div>
                          <div className="text-[11px] text-[#64748B] font-medium mt-1 leading-snug">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                } else if (block.type === "list") {
                  blockContent = (
                    <ul className="space-y-3.5 my-4">
                      {block.items.map((item, lIdx) => {
                        const isBold = item.startsWith("**");
                        let prefix = "";
                        let rest = item;
                        if (isBold) {
                          const parts = item.split("**");
                          if (parts.length >= 3) {
                            prefix = parts[1];
                            rest = parts.slice(2).join("**");
                          }
                        }
                        return (
                          <li key={lIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[#334155] leading-relaxed">
                            <span className="w-5 h-5 rounded-full bg-[#E2E8F0] text-[#0B2452] flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0">
                              ✓
                            </span>
                            <span>
                              {prefix && <strong className="text-[#0B2452] font-semibold">{prefix}: </strong>}
                              {rest.replace(/^:\s*/, "")}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  );
                }

                if (!blockContent) return null;

                if (isTargetForInContentForm) {
                  return (
                    <React.Fragment key={`block-frag-${idx}`}>
                      <CoOwnershipEnquiryCard
                        isMobileInline={true}
                        form={inContentForm}
                        setForm={setInContentForm}
                        submitting={inContentSubmitting}
                        submitted={isEnquirySubmitted}
                        onResetSubmitted={resetBothForms}
                        error={inContentError}
                        setError={setInContentError}
                        onPhoneChange={handleInContentPhoneChange}
                        onSubmit={handleInContentSubmit}
                        isOtpLoadingForThis={otpLoading && otpSource === "incontent"}
                        idPrefix="inContent"
                      />
                      {blockContent}
                    </React.Fragment>
                  );
                }

                return (
                  <React.Fragment key={`block-${idx}`}>
                    {blockContent}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Secondary Visual Break (Optional) */}
            {post.secondaryImage && (
              <figure className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md my-8 bg-[#F8FAFC]">
                <Image
                  src={post.secondaryImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </figure>
            )}

            {/* Interactive FAQs Accordion Section */}
            {post.faqs && post.faqs.length > 0 && (
              <section id="faqs" aria-label="Frequently Asked Questions" className="mt-12 pt-8 border-t border-[#E2E8F0] scroll-mt-24">
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="p-2 bg-[#0B2452] text-white rounded-xl shadow-xs">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono-plex text-xs uppercase tracking-widest text-[#16418C] font-semibold">
                      Got Questions?
                    </span>
                    <h2 className="font-jakarta text-xl sm:text-2xl font-bold text-[#14203A]">
                      Frequently Asked Questions
                    </h2>
                  </div>
                </div>

                <div className="space-y-3">
                  {post.faqs.map((faq, fIdx) => {
                    const isOpen = openFaqIndex === fIdx;
                    return (
                      <div
                        key={fIdx}
                        className="border border-[#E2E8F0] rounded-2xl overflow-hidden bg-white shadow-xs transition"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-jakarta text-sm sm:text-base font-bold text-[#0B2452] hover:bg-[#F8FAFC] transition cursor-pointer gap-4"
                        >
                          <span>{faq.question}</span>
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180 bg-[#0B2452] text-white" : "bg-[#EEF2F8] text-[#0B2452]"
                            }`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#F1F5F9] bg-[#FAFCFF]">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Post Footer & Back Link */}
            <div className="mt-12 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0B2452] hover:text-[#16418C] transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to all articles</span>
              </Link>

              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#16418C] hover:text-[#0B2452] transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{copied ? "Link Copied!" : "Share this post"}</span>
              </button>
            </div>

          </article>

          {/* Sticky Sidebar (5 Columns) */}
          <aside className="lg:col-span-5 xl:col-span-5 space-y-6 lg:sticky lg:top-24">
            
            {/* Sticky Co-Ownership Opportunities Form (OTP-Verified) */}
            <CoOwnershipEnquiryCard
              isMobileInline={false}
              form={sidebarForm}
              setForm={setSidebarForm}
              submitting={sidebarSubmitting}
              submitted={isEnquirySubmitted}
              onResetSubmitted={resetBothForms}
              error={sidebarError}
              setError={setSidebarError}
              onPhoneChange={handleSidebarPhoneChange}
              onSubmit={handleSidebarSubmit}
              isOtpLoadingForThis={otpLoading && otpSource === "sidebar"}
              idPrefix="sidebar"
            />

            {/* Explore Properties CTA Card */}
            <div className="bg-gradient-to-br from-[#071A38] to-[#123068] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-1.5 bg-white/10 text-[#8FB4FF] px-3 py-1 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Curated Assets</span>
                </div>
                <h3 className="font-jakarta text-xl font-bold text-white leading-snug">
                  Start your co-ownership journey today
                </h3>
                <p className="text-xs text-[#A9BDE2] leading-relaxed">
                  Explore verified high-yield properties in Goa, Kerala, Karnataka and Varanasi from ₹10 Lakhs.
                </p>
                <div className="space-y-2.5 pt-2">
                  <Link
                    href="/properties"
                    className="w-full inline-block text-center bg-white hover:bg-[#DCE7FF] text-[#0B2452] font-bold py-3 rounded-full text-xs transition shadow-md"
                  >
                    Browse Properties →
                  </Link>
                  <button
                    onClick={openDownloadModal}
                    className="w-full text-center border border-white/25 hover:bg-white/10 text-white font-semibold py-2.5 rounded-full text-xs transition cursor-pointer"
                  >
                    Download App
                  </button>
                </div>
              </div>
            </div>

          </aside>

        </div>

      </main>

      {/* Related Full Articles Section */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="bg-white border-t border-[#E2E8F0] py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1240px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <span className="font-mono-plex text-xs uppercase tracking-widest text-[#16418C] font-semibold">
                  Comprehensive Publications
                </span>
                <h2 className="font-jakarta text-2xl sm:text-3xl font-bold text-[#14203A] mt-1">
                  More Research Guides & Articles
                </h2>
              </div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#16418C] hover:text-[#0B2452] transition self-start sm:self-auto"
              >
                <span>View all articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blogs/${rel.slug}`}
                  className="bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#16418C] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                >
                  <div className="relative aspect-[16/9] bg-[#EEF2F8] overflow-hidden">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#0B2452] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                      {rel.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-[#0B2452] text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {rel.readTime}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-[11px] text-[#7B8AA8] mb-2">
                      {rel.date}
                    </div>
                    <h3 className="font-jakarta text-lg font-bold text-[#14203A] group-hover:text-[#16418C] transition leading-snug line-clamp-2 mb-2">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-[#5C6B8A] line-clamp-2 leading-relaxed mb-4">
                      {rel.excerpt}
                    </p>
                    <span className="text-xs font-bold text-[#16418C] group-hover:text-[#0B2452] mt-auto flex items-center gap-1">
                      Read complete article →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Guide Chapters & Deep Dives Bottom Grid */}
      {blogTopics && blogTopics.length > 0 && (
        <section className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1240px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <div>
                <span className="font-mono-plex text-xs uppercase tracking-widest text-[#16418C] font-semibold">
                  Guide Chapters & Deep Dives
                </span>
                <h2 className="font-jakarta text-2xl sm:text-3xl font-bold text-[#14203A] mt-1">
                  Explore Topics Across Guides
                </h2>
              </div>
              <Link
                href="/blogs#jump-to-sections"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#16418C] hover:text-[#0B2452] transition self-start sm:self-auto"
              >
                <span>View all topic chapters</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogTopics.slice(0, 6).map((topic, idx) => {
                const targetUrl =
                  topic.blogSlug === post.slug
                    ? topic.anchor
                    : `/blogs/${topic.blogSlug || "what-is-fractional-ownership-in-real-estate"}${topic.anchor}`;
                return (
                  <Link
                    key={idx}
                    href={targetUrl}
                    className="group bg-white border border-[#E2E8F0] hover:border-[#16418C] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] bg-[#EEF2F8] overflow-hidden">
                      <Image
                        src={topic.image}
                        alt={topic.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#0B2452]/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        {topic.tag}
                      </span>
                      <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-[#0B2452] text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {topic.readTime}
                      </span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="text-[10px] font-mono-plex uppercase tracking-wider text-[#16418C] mb-2 font-semibold">
                        {topic.category}
                      </div>
                      <h3 className="font-jakarta text-base font-bold text-[#14203A] group-hover:text-[#16418C] transition leading-snug line-clamp-2 mb-3">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed mb-4">
                        {topic.excerpt}
                      </p>
                      <span className="text-xs font-bold text-[#16418C] group-hover:text-[#0B2452] mt-auto flex items-center gap-1">
                        Jump to section →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* OTP Verification Modal */}
      <OtpModal
        isOpen={showOtpModal}
        onClose={() => {
          setShowOtpModal(false);
          setOtp("");
          setOtpError("");
        }}
        phoneNumber={otpActivePhone}
        otp={otp}
        setOtp={setOtp}
        onVerify={handleVerifyOtp}
        loading={otpLoading}
        error={otpError}
        onResend={handleResendOtp}
        resendLoading={resendLoading}
        resendSuccess={resendSuccess}
        timer={timer}
      />

    </div>
  );
}
