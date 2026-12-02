import React, { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";
import { Plus, Trash2, Building2, ShieldCheck } from "lucide-react";

/* ================= TYPES ================= */
interface Hostel {
  hostel_id: number;
  hostel_name: string;
}

interface Warden {
  warden_id: number;
  name: string;
}

interface Assignment {
  id: number;
  hostel_name: string;
  warden_name: string;
}

const Wardens: React.FC = () => {
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [wardens, setWardens] = useState<Warden[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  // ✅ USE IDS (FIXED)
  const [selectedHostel, setSelectedHostel] = useState<string>("");
  const [selectedWarden, setSelectedWarden] = useState<string>("");

  const [newHostel, setNewHostel] = useState("");

  /* ================= FETCH ================= */
  const fetchHostels = async () => {
    try {
      const res = await fetch("http://localhost:5000/admin/hostels");
      const data = await res.json();
      console.log("Hostels:", data);
      setHostels(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWardens = async () => {
    try {
      const res = await fetch("http://localhost:5000/admin/wardens");
      const data = await res.json();
      console.log("Wardens:", data);
      setWardens(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAssignments = async () => {
    try {
      const res = await fetch("http://localhost:5000/admin/warden-hostel-assignments");
      const data = await res.json();
      console.log("Assignments:", data);
      setAssignments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHostels();
    fetchWardens();
    fetchAssignments();
  }, []);

  /* ================= ADD HOSTEL ================= */
  const addHostel = async () => {
    if (!newHostel.trim()) return;

    await fetch("http://localhost:5000/admin/add-hostel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hostel_name: newHostel }),
    });

    setNewHostel("");
    fetchHostels();
  };

  /* ================= ASSIGN ================= */
  const assignWarden = async () => {
    if (!selectedHostel || !selectedWarden) {
      alert("Please select hostel and warden");
      return;
    }

    // ✅ Prevent duplicate
    const alreadyAssigned = assignments.some(
      a =>
        a.hostel_name ===
          hostels.find(h => h.hostel_id === Number(selectedHostel))?.hostel_name &&
        a.warden_name ===
          wardens.find(w => w.warden_id === Number(selectedWarden))?.name
    );

    if (alreadyAssigned) {
      alert("Already assigned!");
      return;
    }

    await fetch("http://localhost:5000/admin/assign-warden-hostel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        hostel_id: Number(selectedHostel),
        warden_ids: [Number(selectedWarden)],
      }),
    });

    setSelectedHostel("");
    setSelectedWarden("");

    // ✅ refresh all
    fetchAssignments();
  };

  /* ================= DELETE ================= */
  const removeAssignment = async (id: number) => {
    await fetch(`http://localhost:5000/admin/remove-warden-assignment/${id}`, {
      method: "DELETE",
    });

    fetchAssignments();
  };

  /* ================= UI ================= */
  return (
    <DashboardLayout>
      <div className="space-y-10">
        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold">Warden Hostel Management</h1>
        </div>

        {/* ASSIGN */}
        <div className="grid md:grid-cols-3 gap-4 items-end">
          {/* HOSTEL */}
          <div>
            <label>Select Hostel</label>
            <Select value={selectedHostel} onValueChange={setSelectedHostel}>
              <SelectTrigger>
                <SelectValue placeholder="Choose Hostel" />
              </SelectTrigger>
              <SelectContent>
                {hostels.length > 0 ? (
                  hostels.map(h => (
                    <SelectItem
                      key={h.hostel_id}
                      value={String(h.hostel_id)}   // ✅ FIXED
                    >
                      {h.hostel_name}
                    </SelectItem>
                  ))
                ) : (
                  <div className="p-2 text-sm text-gray-500">No hostels</div>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* WARDEN */}
          <div>
            <label>Select Warden</label>
            <Select value={selectedWarden} onValueChange={setSelectedWarden}>
              <SelectTrigger>
                <SelectValue placeholder="Choose Warden" />
              </SelectTrigger>
              <SelectContent>
                {wardens.length > 0 ? (
                  wardens.map(w => (
                    <SelectItem
                      key={w.warden_id}
                      value={String(w.warden_id)}   // ✅ FIXED
                    >
                      {w.name}
                    </SelectItem>
                  ))
                ) : (
                  <div className="p-2 text-sm text-gray-500">No wardens</div>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* BUTTON */}
          <Button onClick={assignWarden} className="text-white">
            <Plus className="w-4 h-4" /> Assign
          </Button>
        </div>

        {/* ADD HOSTEL */}
        <div className="flex gap-2">
          <Input
            placeholder="New Hostel"
            value={newHostel}
            onChange={(e) => setNewHostel(e.target.value)}
          />
          <Button onClick={addHostel}>Add</Button>
        </div>

        {/* ASSIGNMENTS */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Assignments</h3>

          {assignments.length === 0 ? (
            <p className="text-gray-500">No assignments found</p>
          ) : (
            assignments.map(a => (
              <div
                key={a.id}
                className="flex justify-between p-3 border rounded mb-2"
              >
                <div className="flex gap-6">
                  <span>{a.hostel_name}</span>
                  <span>{a.warden_name}</span>
                </div>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => removeAssignment(a.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Wardens;