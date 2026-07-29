"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Milk } from "lucide-react";
import { Logo } from "@/components/navbar/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"phone" | "otp" | "register">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  
  // Registration form state
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [country, setCountry] = useState("India");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [isLoadingPincode, setIsLoadingPincode] = useState(false);
  const [pincodeMsg, setPincodeMsg] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const pin = pincode.trim();
    if (pin.length === 6 && /^\d+$/.test(pin)) {
      setIsLoadingPincode(true);
      
      // Instant local lookup fallback
      const prefix3 = pin.substring(0, 3);
      const prefix2 = pin.substring(0, 2);
      let fastCity = "";
      let fastState = "";

      if (["395", "394"].includes(prefix3)) { fastCity = "Surat"; fastState = "Gujarat"; }
      else if (["380", "382"].includes(prefix3)) { fastCity = "Ahmedabad"; fastState = "Gujarat"; }
      else if (["390", "391"].includes(prefix3)) { fastCity = "Vadodara"; fastState = "Gujarat"; }
      else if (["360", "361"].includes(prefix3)) { fastCity = "Rajkot"; fastState = "Gujarat"; }
      else if (["364"].includes(prefix3)) { fastCity = "Bhavnagar"; fastState = "Gujarat"; }
      else if (["400", "401"].includes(prefix3)) { fastCity = "Mumbai"; fastState = "Maharashtra"; }
      else if (["411", "412"].includes(prefix3)) { fastCity = "Pune"; fastState = "Maharashtra"; }
      else if (prefix2 === "11") { fastCity = "Delhi"; fastState = "Delhi"; }
      else if (prefix2.startsWith("3")) { fastState = "Gujarat"; }
      else if (prefix2.startsWith("4")) { fastState = "Maharashtra"; }

      if (fastCity) setCity(fastCity);
      if (fastState) setStateName(fastState);
      setCountry("India");
      setPincodeMsg("Fetching exact postal details...");

      // API Call for exact details
      fetch(`https://api.postalpincode.in/pincode/${pin}`)
        .then(res => res.json())
        .then(data => {
          if (data && data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
            const postOffice = data[0].PostOffice[0];
            const fetchedCity = postOffice.District || postOffice.Block || postOffice.Name;
            const fetchedState = postOffice.State;
            const fetchedCountry = postOffice.Country || "India";

            setCity(fetchedCity);
            setStateName(fetchedState);
            setCountry(fetchedCountry);
            setPincodeMsg(`Auto-filled: ${fetchedCity}, ${fetchedState}, ${fetchedCountry} ✓`);
          } else if (fastState) {
            setPincodeMsg(`Auto-filled: ${fastCity || fastState}, ${fastState}, India ✓`);
          } else {
            setPincodeMsg("Pincode invalid or not found.");
          }
        })
        .catch(() => {
          if (fastState) {
            setPincodeMsg(`Auto-filled: ${fastCity || fastState}, ${fastState}, India ✓`);
          } else {
            setPincodeMsg("Could not fetch location.");
          }
        })
        .finally(() => {
          setIsLoadingPincode(false);
        });
    } else {
      setPincodeMsg("");
    }
  }, [pincode]);
  
  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) {
      setStep("otp");
      setError("");
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value !== "" && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp: enteredOtp }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.error || "Invalid OTP. Try 1111.");
        return;
      }
      
      if (data.isNewUser) {
        setStep("register");
      } else {
        const user = data.user;
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userId", user.id);
        localStorage.setItem("userName", user.name || "User");
        localStorage.setItem("userPhone", user.phone);
        
        if (user.Address && user.Address.length > 0) {
          const primaryAddr = user.Address.find((a: any) => a.isDefault) || user.Address[0];
          localStorage.setItem("userAddress", primaryAddr.addressLine);
          localStorage.setItem("userCity", primaryAddr.city);
          localStorage.setItem("userState", primaryAddr.state);
          localStorage.setItem("userPincode", primaryAddr.pincode);
        }
        
        window.dispatchEvent(new Event("login-status-change"));
        router.push("/account");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          name: fullName || "User",
          address,
          city,
          state: stateName,
          pincode,
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }
      
      const user = data.user;
      
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userName", user.name || "User");
      localStorage.setItem("userPhone", user.phone);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userAddress", address);
      localStorage.setItem("userCountry", country);
      localStorage.setItem("userState", stateName);
      localStorage.setItem("userCity", city);
      localStorage.setItem("userPincode", pincode);
      
      window.dispatchEvent(new Event("login-status-change"));

      setSuccessMessage(`Login Successful! Welcome ${user.name || "User"}`);
      
      // Delay redirect so user can read the message
      setTimeout(() => {
        router.push("/");
      }, 1500);
      
    } catch (err) {
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen flex-col bg-bg-primary p-4 md:p-8 overflow-y-auto">
      {/* Top Navigation */}
      <div className="flex w-full items-center justify-between px-4 py-4 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-accent-secondary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Logo scrolled={true} compact={true} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 items-center justify-center p-4">
        <div className="flex w-full max-w-[1000px] flex-col overflow-hidden rounded-[2rem] bg-bg-card shadow-[0_20px_60px_-15px_rgba(134,92,0,0.15)] md:flex-row min-h-[600px]">
          
          {/* Left Side - Brand Area */}
          <div className="relative hidden w-full overflow-hidden bg-gradient-to-br from-accent-primary/30 via-bg-secondary to-bg-primary md:flex md:w-[45%] md:items-center md:justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(204,119,34,0.25),transparent_60%)]" />
            <div className="relative flex flex-col items-center gap-6 px-10 text-center">
              <span className="flex h-24 w-24 items-center justify-center rounded-full bg-bg-card/70 shadow-sm backdrop-blur-sm">
                <Milk className="h-11 w-11 text-text-primary/60" strokeWidth={1.4} />
              </span>
              <p className="font-heading text-2xl italic text-text-primary/80">
                Pure Dairy, Nothing Else.
              </p>
            </div>
          </div>

          {/* Right Side - Form Area */}
          <div className="flex w-full flex-col justify-center bg-bg-card p-8 md:w-[55%] md:p-14 lg:p-16">
            
            {step === "register" ? (
              <form onSubmit={handleRegister} className="flex flex-col">
                <div className="mb-3 text-[11px] font-bold tracking-[0.2em] text-accent-secondary uppercase">
                  NEW ACCOUNT
                </div>
                
                <h1 className="mb-2 font-heading text-4xl font-medium text-text-primary">
                  A few details
                </h1>
                
                <p className="mb-8 text-sm text-text-secondary">
                  Tell us where to deliver your dairy.
                  <br/>
                  <span className="text-xs text-text-secondary/70 mt-2 block">
                    New here — add your details to finish.
                  </span>
                </p>

                <div className="space-y-4 mb-8">
                  {/* FULL NAME (Full Length) */}
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter full name..."
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary"
                    />
                  </div>

                  {/* EMAIL ADDRESS (Full Length) */}
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      placeholder="your.email@domain.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary"
                    />
                  </div>

                  {/* STREET / FLAT / HOUSE ADDRESS (Full Length) */}
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                      STREET / FLAT / HOUSE ADDRESS *
                    </label>
                    <input
                      type="text"
                      placeholder="House / Flat No, Street, Area & Landmark..."
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary"
                    />
                  </div>

                  {/* MOBILE NUMBER (50%) & PINCODE (50%) - BELOW ADDRESS FIELD */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                        MOBILE NUMBER *
                      </label>
                      <input
                        type="tel"
                        placeholder="10-digit mobile..."
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm font-semibold text-text-primary outline-none focus:border-accent-secondary"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                        PINCODE *
                      </label>
                      <input
                        type="text"
                        placeholder="6-digit PIN code..."
                        required
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                        className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm font-semibold text-text-primary outline-none focus:border-accent-secondary"
                      />
                      {pincodeMsg && (
                        <p className={`mt-1 text-[10px] font-medium ${pincodeMsg.includes("Auto-filled") ? "text-emerald-700 font-bold" : "text-accent-secondary"}`}>
                          {pincodeMsg}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* COUNTRY & STATE (50% each) */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                        COUNTRY *
                      </label>
                      <input
                        type="text"
                        placeholder="Auto (India)"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                        STATE *
                      </label>
                      <input
                        type="text"
                        placeholder={isLoadingPincode ? "Fetching State..." : "State name"}
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary"
                      />
                    </div>
                  </div>

                  {/* CITY / TOWN (Full Length) */}
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                      CITY / TOWN *
                    </label>
                    <input
                      type="text"
                      placeholder={isLoadingPincode ? "Fetching City..." : "City name"}
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-14 w-full rounded-full bg-accent-primary text-sm font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
                >
                  SAVE & CONTINUE
                </button>
                
                {successMessage && (
                  <div className="mt-5 text-center text-sm font-bold text-accent-secondary">
                    {successMessage}
                  </div>
                )}
              </form>
            ) : (
              <>
                <div className="mb-3 text-xs font-bold tracking-[0.2em] text-accent-secondary">
                  ACCOUNT
                </div>
                
                <h1 className="mb-4 font-heading text-4xl font-medium text-text-primary">
                  Welcome to Jay Bhavani
                </h1>
                
                <p className="mb-12 text-sm text-text-secondary">
                  Enter your number — we'll sign you in or set you up.
                </p>

                {step === "phone" ? (
                  <form onSubmit={handlePhoneSubmit} className="flex flex-col">
                    <label htmlFor="phone" className="mb-2 text-xs font-bold tracking-widest text-text-secondary">
                      PHONE NUMBER
                    </label>
                    
                    <div className="relative mb-10 flex items-center overflow-hidden rounded-full border border-border-theme focus-within:border-accent-secondary focus-within:ring-1 focus-within:ring-accent-secondary transition-all">
                      <div className="flex h-12 items-center justify-center pl-5 pr-3 text-text-secondary border-r border-border-theme bg-bg-hover/50">
                         <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                         </svg>
                         <span className="text-sm font-medium text-text-primary">+91</span>
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className="h-12 w-full px-4 text-text-primary outline-none"
                        placeholder="00000 00000"
                        pattern="[0-9]{10}"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={phone.length !== 10}
                      className="h-14 w-full rounded-full bg-accent-primary text-sm font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:-translate-y-0.5"
                    >
                      SEND OTP
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerify} className="flex flex-col">
                    <button 
                      type="button"
                      onClick={() => setStep("phone")}
                      className="mb-8 flex items-center text-sm text-text-secondary hover:text-text-primary transition-colors w-fit"
                    >
                      <ArrowLeft className="mr-1 h-3.5 w-3.5" />
                      Change number
                    </button>

                    <div className="mb-6 text-center">
                      <p className="text-[11px] font-bold tracking-widest text-text-secondary uppercase">
                        ENTER THE OTP SENT TO +91 {phone}
                      </p>
                    </div>

                    <div className="flex justify-center gap-2 mb-8 sm:gap-4">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          ref={otpRefs[i]}
                          type="text"
                          inputMode="numeric"
                          value={digit}
                          onChange={(e) => handleOtpChange(i, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(i, e)}
                          className={`h-12 w-11 rounded-2xl border text-center text-lg font-semibold outline-none transition-all focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary sm:h-16 sm:w-14 sm:text-xl ${
                            digit ? "border-accent-secondary text-text-primary" : "border-border-theme text-text-primary"
                          }`}
                          required
                        />
                      ))}
                    </div>
                    
                    {error && (
                      <p className="text-accent-secondary text-sm font-semibold text-center mb-4">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={otp.join("").length !== 4}
                      className="h-14 w-full rounded-full bg-accent-primary text-sm font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:-translate-y-0.5"
                    >
                      VERIFY & CONTINUE
                    </button>

                    <div className="mt-6 text-center text-sm">
                      <span className="text-text-secondary">Didn't get it? </span>
                      <button type="button" className="font-semibold text-accent-secondary hover:text-text-primary">
                        Resend OTP
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
