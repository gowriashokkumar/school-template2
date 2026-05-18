"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  CheckCircle, 
  Calendar, 
  CreditCard, 
  User, 
  BookOpen, 
  Phone, 
  Search,
  HelpCircle,
  FileCheck,
  ChevronRight,
  ChevronLeft,
  Mail,
  Clock,
  ArrowRight,
  MapPin
} from "lucide-react";

export default function AdmissionsPage() {
  const [formStep, setFormStep] = useState(1);

  const nextStep = () => setFormStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setFormStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="bg-tertiary min-h-screen font-inter text-neutral">
      {/* Hero Section */}
      <section className="relative bg-primary pt-16 lg:pt-24 pb-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[60%] bg-secondary/10 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] bg-secondary/10 blur-[100px] rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-sm font-semibold tracking-wider mb-6">
              ADMISSIONS 2026-2027
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-montserrat leading-tight">
              Begin Your Journey <br />
              <span className="text-secondary">With Us</span>
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 font-light">
              Our admission process is designed to provide a smooth and transparent experience for parents and students. We welcome applications from students who are eager to learn, grow, and excel in a nurturing academic environment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#apply" className="bg-secondary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white transition flex items-center justify-center gap-2">
                Apply Now <ArrowRight size={18} />
              </a>
              <a href="#status" className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition backdrop-blur-sm border border-white/20 flex items-center justify-center gap-2">
                Check Status
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column (Content) */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Admission Process */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                  <CheckCircle size={24} />
                </div>
                <h2 className="text-3xl font-bold text-primary font-montserrat">Admission Process</h2>
              </div>
              <p className="text-neutral/80 mb-8 leading-relaxed">
                The admission procedure is simple and student-friendly to ensure a hassle-free experience for parents. Admissions are granted based on eligibility, seat availability, and school guidelines.
              </p>
              <div className="space-y-4">
                {[
                  "Fill out the online or offline admission application form.",
                  "Submit the required academic and personal documents.",
                  "Attend the entrance assessment or interaction session (if applicable).",
                  "Receive admission confirmation from the school office.",
                  "Complete the fee payment process to confirm enrollment."
                ].map((step, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    key={idx} 
                    className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-md transition"
                  >
                    <div className="w-8 h-8 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <p className="text-neutral/80 font-medium">{step}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Eligibility & Age Guidelines */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100">
                <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                  <User className="text-secondary" /> General Requirements
                </h3>
                <ul className="space-y-4 text-neutral/80 text-sm">
                  <li className="flex gap-3"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" /> Admission is open for Kindergarten to Higher Secondary levels.</li>
                  <li className="flex gap-3"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" /> Previous academic records are mandatory for higher classes.</li>
                  <li className="flex gap-3"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" /> Transfer Certificate (TC) is required for students from other schools.</li>
                  <li className="flex gap-3"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" /> Students must meet the age criteria prescribed by the institution.</li>
                </ul>
              </div>
              <div className="bg-primary text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-[40px]"></div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
                  <Calendar className="text-secondary" /> Age Guidelines
                </h3>
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="font-semibold text-lg">LKG</span>
                    <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium">3+ Years</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="font-semibold text-lg">UKG</span>
                    <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium">4+ Years</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lg">Grade I</span>
                    <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium">5+ Years</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents Required */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary">
                  <FileCheck size={24} />
                </div>
                <h2 className="text-3xl font-bold text-primary font-montserrat">Required Documents</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
                  <h4 className="font-bold text-lg mb-6 text-primary flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary"></div> Mandatory
                  </h4>
                  <ul className="space-y-3 text-neutral/80 text-sm">
                    {["Birth Certificate Copy", "Passport Size Photographs", "Aadhaar Card Copy", "Previous Academic Report Card", "Transfer Certificate (if applicable)", "Address Proof"].map((doc, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/30"></div> {doc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-lg mb-6 text-primary flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gray-400"></div> Additional
                    </h4>
                    <ul className="space-y-3 text-neutral/80 text-sm">
                      {["Community Certificate (if applicable)", "Medical Records", "Achievement Certificates"].map((doc, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div> {doc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8 p-4 bg-blue-50/50 text-blue-800 text-xs leading-relaxed rounded-xl border border-blue-100/50">
                    All submitted documents should be valid and clearly readable.
                  </div>
                </div>
              </div>
            </div>

            {/* Fee Structure */}
            <div className="bg-white rounded-3xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
              <div className="p-8 md:p-10 border-b border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                    <CreditCard size={24} />
                  </div>
                  <h3 className="text-3xl font-bold text-primary font-montserrat">Fee Structure</h3>
                </div>
                <p className="text-neutral/80 leading-relaxed max-w-2xl">The school follows a transparent and structured fee system to support quality education and student development.</p>
              </div>
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-10 bg-gray-50/50 border-r border-gray-100">
                  <h4 className="font-bold text-primary mb-6 text-lg">Fee Includes</h4>
                  <ul className="space-y-4">
                    {["Tuition Fees", "Laboratory Fees", "Library Fees", "Examination Fees", "Activity & Development Charges"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-neutral/80 font-medium">
                        <CheckCircle size={18} className="text-secondary" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-8 md:p-10">
                  <h4 className="font-bold text-primary mb-6 text-lg">Payment Information</h4>
                  <ul className="space-y-4 text-neutral/80 text-sm leading-relaxed list-disc pl-4 marker:text-primary/30">
                    <li>Fees can be paid term-wise or annually.</li>
                    <li>Payments should be completed before the due date.</li>
                    <li>Fee receipts must be retained for future reference.</li>
                  </ul>
                  <p className="mt-8 text-sm font-semibold text-primary/70">
                    For detailed fee information, parents may contact the school office.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-8">
            
            {/* Key Dates */}
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <Calendar className="text-secondary" /> Key Dates
              </h3>
              <div className="space-y-4">
                {[
                  { date: "May 1 – Jun 30", event: "Application Period", active: true },
                  { date: "July 5 – 10", event: "Entrance Assessment", active: false },
                  { date: "July 20", event: "Results Announcement", active: false },
                  { date: "August 1", event: "Classes Begin", active: false }
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-4 p-4 rounded-xl transition ${item.active ? 'bg-primary/5 border border-primary/10' : 'hover:bg-gray-50'}`}>
                    <div className={`w-1.5 h-12 rounded-full ${item.active ? 'bg-secondary' : 'bg-gray-200'}`}></div>
                    <div>
                      <p className="font-bold text-primary">{item.date}</p>
                      <p className="text-sm text-neutral/60">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Check Application Status */}
            <div id="status" className="bg-gradient-to-br from-primary to-[#001736] rounded-2xl shadow-xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[20px]"></div>
              <h3 className="text-xl font-bold mb-3 relative z-10 flex items-center gap-2">
                <Search size={20} className="text-secondary" /> Check Status
              </h3>
              <p className="text-white/70 text-sm mb-6 relative z-10 leading-relaxed">Track your admission progress using the application reference number.</p>
              
              <div className="relative z-10">
                <label className="block text-xs text-white/50 uppercase tracking-widest font-bold mb-3">Application ID</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="e.g. ABC-2026-0001" 
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-secondary transition text-sm"
                  />
                  <button className="bg-secondary text-primary p-3 rounded-xl hover:bg-white transition">
                    <ArrowRight size={20} />
                  </button>
                </div>
                <div className="mt-8">
                  <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-3">Status Includes</p>
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-white/60">
                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg">Submitted</span>
                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg">Under Review</span>
                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg">Assessment</span>
                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg">Selected</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Need Help? */}
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <HelpCircle className="text-secondary" /> Need Help?
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-neutral/40 uppercase tracking-wider mb-0.5">Call us</p>
                    <p className="font-bold text-primary">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-neutral/40 uppercase tracking-wider mb-0.5">Email us</p>
                    <a href="mailto:admissions@abcschool.com" className="font-bold text-primary hover:text-secondary transition text-sm">admissions@abcschool.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-neutral/40 uppercase tracking-wider mb-0.5">Working Hours</p>
                    <p className="font-bold text-primary text-sm">Mon – Fri : 9 AM – 4 PM</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Admission Steps Form */}
      <section id="apply" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/5 text-primary border border-primary/10 text-xs font-bold tracking-widest mb-4">
              APPLICATION FORM
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-primary font-montserrat mb-6">Admission Steps</h2>
            <p className="text-neutral/60 text-lg max-w-2xl mx-auto">Complete the steps below to submit your application for the upcoming academic year.</p>
          </div>

          <div className="bg-tertiary rounded-[2rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-200">
            {/* Form Progress */}
            <div className="flex justify-between mb-16 relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2 rounded-full"></div>
              <div className="absolute top-1/2 left-0 h-1 bg-secondary -z-10 -translate-y-1/2 transition-all duration-500 ease-out rounded-full" style={{ width: `${((formStep - 1) / 3) * 100}%` }}></div>
              
              {[
                { step: 1, label: "Personal", icon: User },
                { step: 2, label: "Academic", icon: BookOpen },
                { step: 3, label: "Contact", icon: MapPin },
                { step: 4, label: "Review", icon: FileText }
              ].map((s) => (
                <div key={s.step} className="flex flex-col items-center gap-3">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${formStep >= s.step ? 'bg-secondary text-primary shadow-lg shadow-secondary/30 scale-110' : 'bg-gray-200 text-gray-400'}`}>
                    <s.icon size={22} />
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-wider hidden md:block transition-colors duration-300 ${formStep >= s.step ? 'text-primary' : 'text-gray-400'}`}>{s.label}</span>
                </div>
              ))}
            </div>

            {/* Form Content */}
            <div className="min-h-[320px]">
              <AnimatePresence mode="wait">
                
                {formStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-2">1. Personal Info</h3>
                      <p className="text-sm text-neutral/50">Provide the student’s personal and guardian details.</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Student Full Name *</label>
                        <input type="text" placeholder="e.g. Arun Kumar" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Date of Birth *</label>
                        <input type="date" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white text-neutral/80" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold text-primary mb-2">Parent / Guardian Name *</label>
                        <input type="text" placeholder="e.g. Ramesh Kumar" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {formStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-2">2. Academic Details</h3>
                      <p className="text-sm text-neutral/50">Enter previous academic and school information.</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold text-primary mb-2">Previous School Name</label>
                        <input type="text" placeholder="Name of previous institution" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Current Grade</label>
                        <select className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white text-neutral/80 appearance-none">
                          <option>Select Grade</option>
                          <option>LKG</option>
                          <option>UKG</option>
                          <option>Grade I</option>
                          <option>Grade II</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Board of Education</label>
                        <select className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white text-neutral/80 appearance-none">
                          <option>Select Board</option>
                          <option>CBSE</option>
                          <option>ICSE</option>
                          <option>State Board</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold text-primary mb-2">Academic Performance (%)</label>
                        <input type="text" placeholder="Percentage or Grade" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {formStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-2">3. Contact Info</h3>
                      <p className="text-sm text-neutral/50">Provide address and communication details.</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Mobile Number</label>
                        <input type="tel" placeholder="+91" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Email Address</label>
                        <input type="email" placeholder="email@example.com" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold text-primary mb-2">Residential Address</label>
                        <textarea rows="3" placeholder="Full residential address" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white resize-none"></textarea>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold text-primary mb-2">Emergency Contact</label>
                        <input type="tel" placeholder="Alternative mobile number" className="w-full border border-gray-300 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition bg-white" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {formStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="text-center py-4">
                      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 shadow-inner">
                        <CheckCircle size={48} />
                      </div>
                      <h3 className="text-3xl font-bold text-primary mb-4">4. Review</h3>
                      <p className="text-neutral/60 max-w-sm mx-auto mb-10">
                        Carefully verify all details before final submission.
                      </p>
                      
                      <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 text-left space-y-5 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] max-w-md mx-auto">
                        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <User size={18} className="text-secondary" />
                            <span className="font-semibold text-primary">Personal Information</span>
                          </div>
                          <CheckCircle size={18} className="text-green-500" />
                        </div>
                        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <BookOpen size={18} className="text-secondary" />
                            <span className="font-semibold text-primary">Academic Details</span>
                          </div>
                          <CheckCircle size={18} className="text-green-500" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <MapPin size={18} className="text-secondary" />
                            <span className="font-semibold text-primary">Contact Information</span>
                          </div>
                          <CheckCircle size={18} className="text-green-500" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Form Navigation */}
            <div className="flex justify-between mt-12 pt-8 border-t border-gray-200">
              <button 
                onClick={prevStep}
                disabled={formStep === 1}
                className={`flex items-center gap-2 px-6 md:px-8 py-3.5 rounded-xl font-bold transition-all ${formStep === 1 ? 'opacity-0 pointer-events-none' : 'bg-white text-neutral border border-gray-300 hover:bg-gray-50 hover:shadow-md'}`}
              >
                <ChevronLeft size={20} /> Back
              </button>
              
              {formStep < 4 ? (
                <button 
                  onClick={nextStep}
                  className="flex items-center gap-2 px-6 md:px-8 py-3.5 rounded-xl font-bold bg-primary text-white hover:bg-[#003B7A] transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5"
                >
                  Continue <ChevronRight size={20} />
                </button>
              ) : (
                <button 
                  onClick={() => alert("Application Submitted Successfully!")}
                  className="flex items-center gap-2 px-6 md:px-8 py-3.5 rounded-xl font-bold bg-secondary text-primary hover:bg-[#d4b069] transition-all shadow-lg shadow-secondary/30 hover:shadow-xl hover:-translate-y-0.5"
                >
                  Submit Form <CheckCircle size={20} />
                </button>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
