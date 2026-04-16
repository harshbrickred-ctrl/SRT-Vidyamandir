import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle, FileText, IdentificationCard, House } from "@phosphor-icons/react";

const CLASS_OPTIONS = [
  "5th Standard", "6th Standard", "7th Standard", "8th Standard",
  "9th Standard", "10th Standard", "11th Arts", "11th Commerce", "11th Science",
  "12th Arts", "12th Commerce", "12th Science"
];

const DOCUMENTS = [
  { title: "Birth Certificate", desc: "Original and photocopy of the student's birth certificate." },
  { title: "Transfer Certificate (TC)", desc: "Transfer certificate from the previous school, duly signed." },
  { title: "Report Card", desc: "Latest mark sheet or report card from the previous academic year." },
  { title: "Aadhar Card", desc: "Aadhar card copy of the student." },
  { title: "Passport Size Photos", desc: "4 recent passport-sized photographs of the student." },
  { title: "Parent ID Proof", desc: "Government-issued ID proof of parent/guardian (Aadhar/PAN/Voter ID)." },
  { title: "Caste Certificate (if applicable)", desc: "For students applying under reserved categories." },
  { title: "Address Proof", desc: "Utility bill, rental agreement, or any valid address proof." }
];

export default function AdmissionsPage() {
  const [form, setForm] = useState({
    student_name: "", parent_name: "", email: "", phone: "",
    date_of_birth: "", gender: "", address: "",
    previous_school: "", class_applying: "", stream: "", additional_info: ""
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm(p => ({ ...p, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/admissions", form);
      setSubmitted(true);
      toast.success("Application submitted successfully!");
    } catch {
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F9F8F6]">
        <Navbar />
        <div className="pt-28 px-4 max-w-2xl mx-auto text-center" data-testid="admission-success">
          <CheckCircle size={64} weight="duotone" className="mx-auto text-[#254030] mb-6" />
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#1D2A24] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Application Submitted!
          </h1>
          <p className="text-[#5C6B61] mb-8 leading-relaxed">
            Thank you for your interest in S.R.T. Vidyamandir. Your application has been received
            and is being reviewed. We will contact you soon regarding the next steps.
          </p>
          <Link to="/">
            <Button className="rounded-full bg-[#254030] hover:bg-[#1D2A24] text-white px-8 py-3 h-auto" data-testid="back-home-btn">
              <House size={18} className="mr-2" /> Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="admissions-page">
      <Navbar />
      <div className="pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#5C6B61] hover:text-[#254030] mb-6 transition-colors" data-testid="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-3">Admissions 2025-26</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Apply for Admission
          </h1>
          <p className="text-[#5C6B61] mt-3 max-w-xl">
            Fill in the application form below. Ensure all information is accurate and complete.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="border-[#DCD7CE] shadow-sm">
              <CardHeader className="border-b border-[#DCD7CE]">
                <CardTitle className="flex items-center gap-2 text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <IdentificationCard size={24} weight="duotone" className="text-[#254030]" />
                  Application Form
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5" data-testid="admission-form">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Student Name *</label>
                      <Input value={form.student_name} onChange={handleChange("student_name")} required className="h-12" placeholder="Full name of the student" data-testid="input-student-name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Parent/Guardian Name *</label>
                      <Input value={form.parent_name} onChange={handleChange("parent_name")} required className="h-12" placeholder="Parent or guardian name" data-testid="input-parent-name" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Email *</label>
                      <Input type="email" value={form.email} onChange={handleChange("email")} required className="h-12" placeholder="contact@example.com" data-testid="input-email" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Phone *</label>
                      <Input type="tel" value={form.phone} onChange={handleChange("phone")} required className="h-12" placeholder="+91 XXXXX XXXXX" data-testid="input-phone" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Date of Birth *</label>
                      <Input type="date" value={form.date_of_birth} onChange={handleChange("date_of_birth")} required className="h-12" data-testid="input-dob" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Gender *</label>
                      <select
                        value={form.gender}
                        onChange={handleChange("gender")}
                        required
                        className="flex h-12 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        data-testid="select-gender"
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Class Applying For *</label>
                    <select
                      value={form.class_applying}
                      onChange={handleChange("class_applying")}
                      required
                      className="flex h-12 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      data-testid="select-class"
                    >
                      <option value="">Select Class</option>
                      {CLASS_OPTIONS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Address *</label>
                    <Textarea value={form.address} onChange={handleChange("address")} required rows={3} placeholder="Complete residential address" data-testid="input-address" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Previous School</label>
                    <Input value={form.previous_school} onChange={handleChange("previous_school")} className="h-12" placeholder="Name of previous school (if any)" data-testid="input-prev-school" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1D2A24] mb-1.5">Additional Information</label>
                    <Textarea value={form.additional_info} onChange={handleChange("additional_info")} rows={3} placeholder="Any additional information or special requirements" data-testid="input-additional" />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-[#254030] hover:bg-[#1D2A24] text-white py-3 h-auto text-base"
                    data-testid="submit-admission-btn"
                  >
                    {loading ? "Submitting..." : "Submit Application"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border-[#DCD7CE] shadow-sm sticky top-24">
              <CardHeader className="border-b border-[#DCD7CE]">
                <CardTitle className="flex items-center gap-2 text-[#1D2A24] text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <FileText size={20} weight="duotone" className="text-[#254030]" />
                  Documents Required
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <Accordion type="single" collapsible data-testid="documents-accordion">
                  {DOCUMENTS.map((doc, i) => (
                    <AccordionItem key={i} value={`doc-${i}`}>
                      <AccordionTrigger className="text-sm text-[#1D2A24] hover:no-underline" data-testid={`doc-trigger-${i}`}>
                        {doc.title}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-[#5C6B61]">
                        {doc.desc}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
