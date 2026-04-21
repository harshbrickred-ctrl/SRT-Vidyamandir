import { useState, useEffect, useCallback, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import api, { formatApiErrorDetail } from "@/lib/api";
import { toast } from "sonner";
import {
  House, Megaphone, CalendarBlank, Student, EnvelopeSimple,
  Images, SignOut, Plus, Trash, MagnifyingGlass, Export,
  CaretDown, CheckCircle, XCircle, Clock, Queue, UploadSimple,
  Users
} from "@phosphor-icons/react";

const BACKEND_URL = (process.env.REACT_APP_BACKEND_URL || "http://localhost:8000").replace(/\/+$/, "");

function SearchBar({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="relative" data-testid="search-bar">
      <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5C6B61]" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-9 h-9 text-sm w-64"
        data-testid="search-input"
      />
    </div>
  );
}

function DashboardOverview({ stats }) {
  const cards = [
    { label: "Total Applications", value: stats.total_admissions || 0, icon: Student, color: "bg-[#254030]" },
    { label: "Pending", value: stats.pending_admissions || 0, icon: Clock, color: "bg-yellow-600" },
    { label: "Approved", value: stats.approved_admissions || 0, icon: CheckCircle, color: "bg-green-700" },
    { label: "Announcements", value: stats.total_announcements || 0, icon: Megaphone, color: "bg-[#C8553D]" },
    { label: "Events", value: stats.total_events || 0, icon: CalendarBlank, color: "bg-[#254030]" },
    { label: "Messages", value: stats.total_contacts || 0, icon: EnvelopeSimple, color: "bg-[#C8553D]" },
    { label: "Gallery", value: stats.total_gallery || 0, icon: Images, color: "bg-[#254030]" },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3" data-testid="dashboard-overview">
      {cards.map((c) => (
        <Card key={c.label} className="border border-[#DCD7CE] shadow-none">
          <CardContent className="p-3 flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-lg ${c.color} flex items-center justify-center flex-shrink-0`}>
              <c.icon size={18} weight="fill" className="text-white" />
            </div>
            <div>
              <p className="text-xl font-bold text-[#1D2A24] leading-tight">{c.value}</p>
              <p className="text-[10px] text-[#5C6B61] leading-tight">{c.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function AnnouncementsManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", priority: "normal" });
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    try {
      const params = search ? { search } : {};
      const { data } = await api.get("/announcements", { params });
      setItems(data);
    } catch {}
  }, [search]);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/announcements", form);
      toast.success("Announcement created");
      setForm({ title: "", content: "", priority: "normal" });
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    }
  };

  const handleDelete = async (id) => {
    try { await api.delete(`/announcements/${id}`); toast.success("Deleted"); load(); }
    catch { toast.error("Delete failed"); }
  };

  return (
    <div data-testid="announcements-manager">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>Announcements</h3>
        <div className="flex items-center gap-2">
          <SearchBar value={search} onChange={setSearch} placeholder="Search announcements..." />
          <Button onClick={() => setShowForm(!showForm)} size="sm" className="bg-[#254030] hover:bg-[#1D2A24] text-white" data-testid="add-announcement-btn">
            <Plus size={16} className="mr-1" /> Add
          </Button>
        </div>
      </div>
      {showForm && (
        <Card className="mb-4 border-[#DCD7CE]">
          <CardContent className="p-4">
            <form onSubmit={handleCreate} className="space-y-3" data-testid="announcement-form">
              <Input placeholder="Title" value={form.title} onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))} required className="h-10" data-testid="announcement-title-input" />
              <Textarea placeholder="Content" value={form.content} onChange={(e) => setForm(p => ({ ...p, content: e.target.value }))} required rows={3} data-testid="announcement-content-input" />
              <select value={form.priority} onChange={(e) => setForm(p => ({ ...p, priority: e.target.value }))} className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm" data-testid="announcement-priority-select">
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
              <Button type="submit" size="sm" className="bg-[#C8553D] hover:bg-[#b04832] text-white" data-testid="save-announcement-btn">Save</Button>
            </form>
          </CardContent>
        </Card>
      )}
      <div className="border rounded-lg border-[#DCD7CE] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#EAE6DF]">
              <TableHead className="text-[#1D2A24] font-semibold">Title</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Priority</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Date</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center text-[#5C6B61] py-8">No announcements found</TableCell></TableRow>
            ) : items.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-medium text-[#1D2A24]">{a.title}</TableCell>
                <TableCell>
                  <Badge variant={a.priority === "urgent" ? "destructive" : a.priority === "high" ? "default" : "secondary"} className={a.priority === "high" ? "bg-[#C8553D]" : ""}>
                    {a.priority}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-[#5C6B61]">{a.created_at ? new Date(a.created_at).toLocaleDateString() : "—"}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50" onClick={() => handleDelete(a.id)} data-testid={`delete-announcement-${a.id}`}>
                    <Trash size={16} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function EventsManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", date: "", category: "general", image_url: "" });
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const load = useCallback(async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (categoryFilter !== "all") params.category = categoryFilter;
      const { data } = await api.get("/events", { params });
      setItems(data);
    } catch {}
  }, [search, categoryFilter]);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/events", form);
      toast.success("Event created");
      setForm({ title: "", description: "", date: "", category: "general", image_url: "" });
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    }
  };

  const handleDelete = async (id) => {
    try { await api.delete(`/events/${id}`); toast.success("Deleted"); load(); }
    catch { toast.error("Delete failed"); }
  };

  return (
    <div data-testid="events-manager">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>Events</h3>
        <div className="flex items-center gap-2">
          <SearchBar value={search} onChange={setSearch} placeholder="Search events..." />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm" data-testid="event-category-filter">
            <option value="all">All Categories</option>
            <option value="general">General</option>
            <option value="clean_india">Clean India</option>
            <option value="plantation">Plantation</option>
            <option value="camp">Camp</option>
            <option value="sports">Sports</option>
            <option value="cultural">Cultural</option>
          </select>
          <Button onClick={() => setShowForm(!showForm)} size="sm" className="bg-[#254030] hover:bg-[#1D2A24] text-white" data-testid="add-event-btn">
            <Plus size={16} className="mr-1" /> Add
          </Button>
        </div>
      </div>
      {showForm && (
        <Card className="mb-4 border-[#DCD7CE]">
          <CardContent className="p-4">
            <form onSubmit={handleCreate} className="space-y-3" data-testid="event-form">
              <Input placeholder="Event Title" value={form.title} onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))} required className="h-10" data-testid="event-title-input" />
              <Textarea placeholder="Description" value={form.description} onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))} required rows={3} data-testid="event-desc-input" />
              <div className="grid grid-cols-2 gap-3">
                <Input type="date" value={form.date} onChange={(e) => setForm(p => ({ ...p, date: e.target.value }))} required className="h-10" data-testid="event-date-input" />
                <select value={form.category} onChange={(e) => setForm(p => ({ ...p, category: e.target.value }))} className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm" data-testid="event-category-select">
                  <option value="general">General</option>
                  <option value="clean_india">Clean India</option>
                  <option value="plantation">Plantation</option>
                  <option value="camp">Educational Camp</option>
                  <option value="sports">Sports</option>
                  <option value="cultural">Cultural</option>
                </select>
              </div>
              <Button type="submit" size="sm" className="bg-[#C8553D] hover:bg-[#b04832] text-white" data-testid="save-event-btn">Save</Button>
            </form>
          </CardContent>
        </Card>
      )}
      <div className="border rounded-lg border-[#DCD7CE] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#EAE6DF]">
              <TableHead className="text-[#1D2A24] font-semibold">Title</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Category</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Date</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center text-[#5C6B61] py-8">No events found</TableCell></TableRow>
            ) : items.map((ev) => (
              <TableRow key={ev.id}>
                <TableCell className="font-medium text-[#1D2A24]">{ev.title}</TableCell>
                <TableCell><Badge variant="secondary">{ev.category}</Badge></TableCell>
                <TableCell className="text-sm text-[#5C6B61]">{ev.date || "—"}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50" onClick={() => handleDelete(ev.id)} data-testid={`delete-event-${ev.id}`}>
                    <Trash size={16} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function StudentsManager() {
  const [students, setStudents] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    try {
      const params = {};
      if (search) params.search = search;
      const { data } = await api.get("/students", { params });
      setStudents(data);
    } catch (err) {
      console.error("Failed to load students:", err);
    }
  }, [search]);

  useEffect(() => { load(); }, [load]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error("Please select a CSV file.");
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      const { data } = await api.post("/students/upload-csv", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      toast.success(`${data.inserted_count} students imported`);
      setSelectedFile(null);
      load();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div data-testid="students-manager">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Students
          </h3>
          <p className="text-sm text-[#5C6B61] max-w-2xl">
            Upload a CSV file to populate the student roster and power the birthday section on the landing page.
          </p>
        </div>
        <Button onClick={load} size="sm" variant="outline" className="border-[#254030] text-[#254030]" data-testid="refresh-students-btn">
          Refresh List
        </Button>
      </div>

      <Card className="mb-4 border-[#DCD7CE]">
        <CardContent className="p-4 space-y-4">
          <form onSubmit={handleUpload} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] items-end">
            <div>
              <label className="block text-sm font-medium text-[#1D2A24] mb-2">Student CSV File</label>
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="block w-full text-sm text-[#5C6B61]"
                data-testid="students-csv-input"
              />
              <p className="text-xs text-[#5C6B61] mt-2">
                Required: name, date_of_birth (YYYY-MM-DD). Optional: class, section, gender.
              </p>
            </div>
            <Button type="submit" size="sm" className="bg-[#254030] hover:bg-[#1D2A24] text-white" disabled={uploading} data-testid="upload-students-btn">
              <UploadSimple size={16} className="mr-2" /> {uploading ? "Uploading..." : "Upload CSV"}
            </Button>
          </form>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-[#5C6B61]">Loaded students: {students.length}</span>
            <SearchBar value={search} onChange={setSearch} placeholder="Search students..." />
          </div>
        </CardContent>
      </Card>

      <div className="border rounded-lg border-[#DCD7CE] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#EAE6DF]">
              <TableHead className="text-[#1D2A24] font-semibold">Name</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">DOB</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Class</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Section</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center text-[#5C6B61] py-8">No students found</TableCell></TableRow>
            ) : students.map((student) => (
              <TableRow key={student.id || `${student.name}-${student.date_of_birth}`}>
                <TableCell className="font-medium text-[#1D2A24]">{student.name}</TableCell>
                <TableCell className="text-sm text-[#5C6B61]">{student.date_of_birth}</TableCell>
                <TableCell className="text-sm text-[#5C6B61]">{student.class_name || student.class || student.class_applying || "—"}</TableCell>
                <TableCell className="text-sm text-[#5C6B61]">{student.section || "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function AdmissionsViewer() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");

  const load = useCallback(async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter !== "all") params.status = statusFilter;
      if (classFilter !== "all") params.class_filter = classFilter;
      const { data } = await api.get("/admissions", { params });
      setItems(data);
    } catch (err) {
      console.error("Failed to load admissions:", err);
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Failed to load admissions");
    }
  }, [search, statusFilter, classFilter]);

  useEffect(() => { load(); }, [load]);

  const handleStatusUpdate = async (admissionId, newStatus) => {
    try {
      await api.put(`/admissions/${admissionId}/status`, { status: newStatus });
      toast.success(`Application ${newStatus}`);
      load();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Status update failed");
    }
  };

  const handleExport = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (classFilter !== "all") params.set("class_filter", classFilter);
    window.open(`${BACKEND_URL}/api/admissions/export?${params.toString()}`, "_blank");
  };

  const statusConfig = {
    pending: { icon: Clock, color: "bg-yellow-100 text-yellow-800", label: "Pending" },
    approved: { icon: CheckCircle, color: "bg-green-100 text-green-800", label: "Approved" },
    rejected: { icon: XCircle, color: "bg-red-100 text-red-800", label: "Rejected" },
    waitlisted: { icon: Queue, color: "bg-blue-100 text-blue-800", label: "Waitlisted" }
  };

  return (
    <div data-testid="admissions-viewer">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Admission Applications ({items.length})
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          <SearchBar value={search} onChange={setSearch} placeholder="Search students..." />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm" data-testid="admission-status-filter">
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="waitlisted">Waitlisted</option>
          </select>
          <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm" data-testid="admission-class-filter">
            <option value="all">All Classes</option>
            {["5th Standard","6th Standard","7th Standard","8th Standard","9th Standard","10th Standard","11th Arts","11th Commerce","11th Science","12th Arts","12th Commerce","12th Science"].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <Button onClick={handleExport} size="sm" variant="outline" className="border-[#254030] text-[#254030]" data-testid="export-admissions-btn">
            <Export size={16} className="mr-1" /> CSV
          </Button>
        </div>
      </div>
      <div className="border rounded-lg border-[#DCD7CE] overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#EAE6DF]">
              <TableHead className="text-[#1D2A24] font-semibold">Student</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Parent</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Class</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Contact</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Status</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Date</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center text-[#5C6B61] py-8">No applications found</TableCell></TableRow>
            ) : items.map((a) => {
              const sc = statusConfig[a.status] || statusConfig.pending;
              return (
                <TableRow key={a.id}>
                  <TableCell className="font-medium text-[#1D2A24]">{a.student_name}</TableCell>
                  <TableCell className="text-[#5C6B61] text-sm">{a.parent_name}</TableCell>
                  <TableCell className="text-[#5C6B61] text-sm">{a.class_applying}</TableCell>
                  <TableCell className="text-[#5C6B61] text-sm">
                    <div>{a.email}</div>
                    <div className="text-xs">{a.phone}</div>
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${sc.color}`}>
                      <sc.icon size={12} weight="bold" />
                      {sc.label}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-[#5C6B61]">{a.submitted_at ? new Date(a.submitted_at).toLocaleDateString() : "—"}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="text-xs" data-testid={`status-dropdown-${a.id}`}>
                          Update <CaretDown size={12} className="ml-1" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleStatusUpdate(a.id, "approved")} className="text-green-700" data-testid={`approve-${a.id}`}>
                          <CheckCircle size={14} className="mr-2" /> Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate(a.id, "rejected")} className="text-red-700" data-testid={`reject-${a.id}`}>
                          <XCircle size={14} className="mr-2" /> Reject
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate(a.id, "waitlisted")} className="text-blue-700" data-testid={`waitlist-${a.id}`}>
                          <Queue size={14} className="mr-2" /> Waitlist
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate(a.id, "pending")} className="text-yellow-700" data-testid={`pending-${a.id}`}>
                          <Clock size={14} className="mr-2" /> Pending
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function MessagesViewer() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    try {
      const params = search ? { search } : {};
      const { data } = await api.get("/contact", { params });
      setItems(data);
    } catch {}
  }, [search]);

  useEffect(() => { load(); }, [load]);

  const handleExport = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    window.open(`${BACKEND_URL}/api/contact/export?${params.toString()}`, "_blank");
  };

  return (
    <div data-testid="messages-viewer">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Contact Messages ({items.length})
        </h3>
        <div className="flex items-center gap-2">
          <SearchBar value={search} onChange={setSearch} placeholder="Search messages..." />
          <Button onClick={handleExport} size="sm" variant="outline" className="border-[#254030] text-[#254030]" data-testid="export-messages-btn">
            <Export size={16} className="mr-1" /> CSV
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-center text-[#5C6B61] py-8">No messages found</p>
        ) : items.map((m) => (
          <Card key={m.id} className="border-[#DCD7CE] shadow-none">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-[#1D2A24]">{m.name}</p>
                  <p className="text-xs text-[#5C6B61]">{m.email} {m.phone && `| ${m.phone}`}</p>
                </div>
                <span className="text-xs text-[#5C6B61]">{m.submitted_at ? new Date(m.submitted_at).toLocaleDateString() : ""}</span>
              </div>
              <p className="font-medium text-sm text-[#254030] mt-2">{m.subject}</p>
              <p className="text-sm text-[#5C6B61] mt-1">{m.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function GalleryManager() {
  const [items, setItems] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("general");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploading, setUploading] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const fileRef = useRef(null);

  const load = useCallback(async () => {
    try {
      const params = categoryFilter !== "all" ? { category: categoryFilter } : {};
      const { data } = await api.get("/gallery", { params });
      setItems(data);
    } catch {}
  }, [categoryFilter]);

  useEffect(() => { load(); }, [load]);

  const handleUpload = async (e) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) { toast.error("Please select an image"); return; }
    if (!uploadTitle.trim()) { toast.error("Please enter a title"); return; }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const params = new URLSearchParams({ title: uploadTitle, category: uploadCategory, description: uploadDesc });
      await api.post(`/gallery/upload?${params.toString()}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      toast.success("Image uploaded!");
      setUploadTitle("");
      setUploadCategory("general");
      setUploadDesc("");
      if (fileRef.current) fileRef.current.value = "";
      setShowUpload(false);
      load();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try { await api.delete(`/gallery/${id}`); toast.success("Deleted"); load(); }
    catch { toast.error("Delete failed"); }
  };

  return (
    <div data-testid="gallery-manager">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Gallery ({items.length})
        </h3>
        <div className="flex items-center gap-2">
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm" data-testid="gallery-category-filter">
            <option value="all">All Categories</option>
            <option value="campus">Campus</option>
            <option value="events">Events</option>
            <option value="sports">Sports</option>
            <option value="academics">Academics</option>
            <option value="general">General</option>
          </select>
          <Button onClick={() => setShowUpload(!showUpload)} size="sm" className="bg-[#254030] hover:bg-[#1D2A24] text-white" data-testid="upload-gallery-btn">
            <UploadSimple size={16} className="mr-1" /> Upload
          </Button>
        </div>
      </div>

      {showUpload && (
        <Card className="mb-4 border-[#DCD7CE]">
          <CardContent className="p-4">
            <form onSubmit={handleUpload} className="space-y-3" data-testid="gallery-upload-form">
              <Input placeholder="Image Title" value={uploadTitle} onChange={(e) => setUploadTitle(e.target.value)} required className="h-10" data-testid="gallery-title-input" />
              <div className="grid grid-cols-2 gap-3">
                <select value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm" data-testid="gallery-category-select">
                  <option value="campus">Campus</option>
                  <option value="events">Events</option>
                  <option value="sports">Sports</option>
                  <option value="academics">Academics</option>
                  <option value="general">General</option>
                </select>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm"
                  data-testid="gallery-file-input"
                />
              </div>
              <Input placeholder="Description (optional)" value={uploadDesc} onChange={(e) => setUploadDesc(e.target.value)} className="h-10" data-testid="gallery-desc-input" />
              <Button type="submit" disabled={uploading} size="sm" className="bg-[#C8553D] hover:bg-[#b04832] text-white" data-testid="upload-submit-btn">
                {uploading ? "Uploading..." : "Upload Image"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {items.length === 0 ? (
        <p className="text-center text-[#5C6B61] py-8">No gallery images. Upload your first image above.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <Card key={item.id} className="border-[#DCD7CE] shadow-none overflow-hidden group" data-testid={`gallery-item-${item.id}`}>
              <div className="aspect-square bg-[#EAE6DF] relative overflow-hidden">
                {item.storage_path ? (
                  <GalleryImage galleryId={item.id} alt={item.title} />
                ) : item.image_url ? (
                  <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Images size={32} className="text-[#5C6B61]" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={() => handleDelete(item.id)} data-testid={`delete-gallery-${item.id}`}>
                    <Trash size={20} />
                  </Button>
                </div>
              </div>
              <CardContent className="p-3">
                <p className="text-sm font-medium text-[#1D2A24] truncate">{item.title}</p>
                <p className="text-xs text-[#5C6B61]">{item.category}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function GalleryImage({ galleryId, alt }) {
  const [src, setSrc] = useState(null);

  useEffect(() => {
    let revoke = null;
    api.get(`/gallery/image/${galleryId}`, { responseType: "blob" })
      .then(res => {
        const url = URL.createObjectURL(res.data);
        setSrc(url);
        revoke = url;
      })
      .catch(() => {});
    return () => { if (revoke) URL.revokeObjectURL(revoke); };
  }, [galleryId]);

  if (!src) return <div className="w-full h-full flex items-center justify-center"><Images size={32} className="text-[#5C6B61] animate-pulse" /></div>;
  return <img src={src} alt={alt} className="w-full h-full object-cover" />;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/stats").then(r => setStats(r.data)).catch(() => {});
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="admin-dashboard">
      <div className="bg-[#1D2A24] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#254030] flex items-center justify-center">
              <span className="text-white font-bold text-xs" style={{ fontFamily: "'Playfair Display', serif" }}>SRT</span>
            </div>
            <span className="font-medium text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="text-white/60 hover:text-white text-sm flex items-center gap-1.5 transition-colors" data-testid="admin-home-link">
              <House size={16} /> View Site
            </a>
            <span className="text-white/40 text-sm hidden sm:inline">{user?.email}</span>
            <Button onClick={handleLogout} variant="ghost" size="sm" className="text-white/60 hover:text-white hover:bg-white/10" data-testid="admin-logout-btn">
              <SignOut size={16} className="mr-1" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }} data-testid="dashboard-heading">
            Welcome back, {user?.name || "Admin"}
          </h1>
          <p className="text-[#5C6B61] text-sm mt-1">Manage your school website content and applications.</p>
        </div>

        <DashboardOverview stats={stats} />

        <div className="mt-8">
          <Tabs defaultValue="admissions" data-testid="admin-tabs">
            <TabsList className="bg-[#EAE6DF] rounded-full p-1 h-auto flex-wrap">
              <TabsTrigger value="admissions" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-admissions">
                <Student size={16} className="mr-1.5" /> Admissions
              </TabsTrigger>
              <TabsTrigger value="students" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-students">
                <Users size={16} className="mr-1.5" /> Students
              </TabsTrigger>
              <TabsTrigger value="announcements" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-announcements">
                <Megaphone size={16} className="mr-1.5" /> Announcements
              </TabsTrigger>
              <TabsTrigger value="events" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-events">
                <CalendarBlank size={16} className="mr-1.5" /> Events
              </TabsTrigger>
              <TabsTrigger value="gallery" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-gallery">
                <Images size={16} className="mr-1.5" /> Gallery
              </TabsTrigger>
              <TabsTrigger value="messages" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-messages">
                <EnvelopeSimple size={16} className="mr-1.5" /> Messages
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="admissions"><AdmissionsViewer /></TabsContent>
              <TabsContent value="students"><StudentsManager /></TabsContent>
              <TabsContent value="announcements"><AnnouncementsManager /></TabsContent>
              <TabsContent value="events"><EventsManager /></TabsContent>
              <TabsContent value="gallery"><GalleryManager /></TabsContent>
              <TabsContent value="messages"><MessagesViewer /></TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
