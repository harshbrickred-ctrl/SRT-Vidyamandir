import { useState, useEffect, useCallback } from "react";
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
import api, { formatApiErrorDetail } from "@/lib/api";
import { toast } from "sonner";
import {
  House, Megaphone, CalendarBlank, Student, EnvelopeSimple,
  Images, SignOut, Plus, Trash, Pencil, Eye
} from "@phosphor-icons/react";

function DashboardOverview({ stats }) {
  const cards = [
    { label: "Applications", value: stats.total_contacts || 0, icon: Student, color: "bg-[#254030]" },
    { label: "Announcements", value: stats.total_announcements || 0, icon: Megaphone, color: "bg-[#C8553D]" },
    { label: "Events", value: stats.total_events || 0, icon: CalendarBlank, color: "bg-[#254030]" },
    { label: "Messages", value: stats.total_contacts || 0, icon: EnvelopeSimple, color: "bg-[#C8553D]" },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-testid="dashboard-overview">
      {cards.map((c) => (
        <Card key={c.label} className="border border-[#DCD7CE] shadow-none">
          <CardContent className="p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${c.color} flex items-center justify-center flex-shrink-0`}>
              <c.icon size={20} weight="fill" className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1D2A24]">{c.value}</p>
              <p className="text-xs text-[#5C6B61]">{c.label}</p>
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

  const load = useCallback(async () => {
    try { const { data } = await api.get("/announcements"); setItems(data); } catch {}
  }, []);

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
    try {
      await api.delete(`/announcements/${id}`);
      toast.success("Deleted");
      load();
    } catch { toast.error("Delete failed"); }
  };

  return (
    <div data-testid="announcements-manager">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>Announcements</h3>
        <Button onClick={() => setShowForm(!showForm)} size="sm" className="bg-[#254030] hover:bg-[#1D2A24] text-white" data-testid="add-announcement-btn">
          <Plus size={16} className="mr-1" /> Add New
        </Button>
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
              <TableRow><TableCell colSpan={4} className="text-center text-[#5C6B61] py-8">No announcements yet</TableCell></TableRow>
            ) : items.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-medium text-[#1D2A24]">{a.title}</TableCell>
                <TableCell>
                  <Badge variant={a.priority === "urgent" ? "destructive" : a.priority === "high" ? "default" : "secondary"} className={a.priority === "urgent" ? "" : a.priority === "high" ? "bg-[#C8553D]" : ""}>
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

  const load = useCallback(async () => {
    try { const { data } = await api.get("/events"); setItems(data); } catch {}
  }, []);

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
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#1D2A24]" style={{ fontFamily: "'Playfair Display', serif" }}>Events</h3>
        <Button onClick={() => setShowForm(!showForm)} size="sm" className="bg-[#254030] hover:bg-[#1D2A24] text-white" data-testid="add-event-btn">
          <Plus size={16} className="mr-1" /> Add New
        </Button>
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
              <Input placeholder="Image URL (optional)" value={form.image_url} onChange={(e) => setForm(p => ({ ...p, image_url: e.target.value }))} className="h-10" data-testid="event-image-input" />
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
              <TableRow><TableCell colSpan={4} className="text-center text-[#5C6B61] py-8">No events yet</TableCell></TableRow>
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

function AdmissionsViewer() {
  const [items, setItems] = useState([]);

  const load = useCallback(async () => {
    try { const { data } = await api.get("/admissions"); setItems(data); } catch {}
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div data-testid="admissions-viewer">
      <h3 className="text-lg font-semibold text-[#1D2A24] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
        Admission Applications
      </h3>
      <div className="border rounded-lg border-[#DCD7CE] overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#EAE6DF]">
              <TableHead className="text-[#1D2A24] font-semibold">Student</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Parent</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Class</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Phone</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Status</TableHead>
              <TableHead className="text-[#1D2A24] font-semibold">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center text-[#5C6B61] py-8">No applications yet</TableCell></TableRow>
            ) : items.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-medium text-[#1D2A24]">{a.student_name}</TableCell>
                <TableCell className="text-[#5C6B61]">{a.parent_name}</TableCell>
                <TableCell className="text-[#5C6B61]">{a.class_applying}</TableCell>
                <TableCell className="text-[#5C6B61]">{a.phone}</TableCell>
                <TableCell>
                  <Badge variant={a.status === "approved" ? "default" : a.status === "rejected" ? "destructive" : "secondary"}
                    className={a.status === "approved" ? "bg-[#254030]" : ""}>
                    {a.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-[#5C6B61]">{a.submitted_at ? new Date(a.submitted_at).toLocaleDateString() : "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function MessagesViewer() {
  const [items, setItems] = useState([]);

  const load = useCallback(async () => {
    try { const { data } = await api.get("/contact"); setItems(data); } catch {}
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div data-testid="messages-viewer">
      <h3 className="text-lg font-semibold text-[#1D2A24] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
        Contact Messages
      </h3>
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-center text-[#5C6B61] py-8">No messages yet</p>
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
      {/* Top bar */}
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
          <Tabs defaultValue="announcements" data-testid="admin-tabs">
            <TabsList className="bg-[#EAE6DF] rounded-full p-1 h-auto flex-wrap">
              <TabsTrigger value="announcements" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-announcements">
                <Megaphone size={16} className="mr-1.5" /> Announcements
              </TabsTrigger>
              <TabsTrigger value="events" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-events">
                <CalendarBlank size={16} className="mr-1.5" /> Events
              </TabsTrigger>
              <TabsTrigger value="admissions" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-admissions">
                <Student size={16} className="mr-1.5" /> Admissions
              </TabsTrigger>
              <TabsTrigger value="messages" className="rounded-full data-[state=active]:bg-[#254030] data-[state=active]:text-white px-4 py-2 text-sm" data-testid="tab-messages">
                <EnvelopeSimple size={16} className="mr-1.5" /> Messages
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="announcements"><AnnouncementsManager /></TabsContent>
              <TabsContent value="events"><EventsManager /></TabsContent>
              <TabsContent value="admissions"><AdmissionsViewer /></TabsContent>
              <TabsContent value="messages"><MessagesViewer /></TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
