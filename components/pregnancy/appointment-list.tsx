"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { createAppointment, updateAppointment, deleteAppointment } from "@/app/actions/pregnancy";

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_type: string | null;
  doctor_name: string | null;
  location: string | null;
  notes: string | null;
  completed: boolean;
}

interface AppointmentListProps {
  appointments: Appointment[];
  pregnancyId: string;
}

const APPOINTMENT_TYPES = [
  { value: "checkup", label: "Regular Checkup" },
  { value: "ultrasound", label: "Ultrasound" },
  { value: "blood_test", label: "Blood Test" },
  { value: "glucose_test", label: "Glucose Test" },
  { value: "anatomy_scan", label: "Anatomy Scan" },
  { value: "nst", label: "Non-Stress Test" },
  { value: "other", label: "Other" },
];

export default function AppointmentList({
  appointments,
  pregnancyId,
}: AppointmentListProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  async function handleCreateAppointment(formData: FormData) {
    setLoading(true);
    setError(null);

    formData.append("pregnancy_id", pregnancyId);
    const result = await createAppointment(formData);

    if (result?.error) {
      setError(result.error);
    } else {
      setDialogOpen(false);
    }

    setLoading(false);
  }

  async function handleToggleComplete(appointmentId: string, completed: boolean) {
    const formData = new FormData();
    formData.append("appointment_id", appointmentId);
    formData.append("completed", String(!completed));
    await updateAppointment(formData);
  }

  async function handleDelete(appointmentId: string) {
    if (confirm("Are you sure you want to delete this appointment?")) {
      await deleteAppointment(appointmentId);
    }
  }

  return (
    <Card className="border-2 border-purple-100">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl text-gray-900">Appointments</CardTitle>
            <CardDescription>Upcoming visits and checkups</CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                + Add
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Appointment</DialogTitle>
                <DialogDescription>
                  Schedule a new appointment
                </DialogDescription>
              </DialogHeader>
              <form action={handleCreateAppointment} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="appointment_date">Date & Time *</Label>
                  <Input
                    id="appointment_date"
                    name="appointment_date"
                    type="datetime-local"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="appointment_type">Type</Label>
                  <Select name="appointment_type">
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {APPOINTMENT_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doctor_name">Doctor Name</Label>
                  <Input
                    id="doctor_name"
                    name="doctor_name"
                    placeholder="Dr. Smith"
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="Hospital or clinic name"
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Any additional notes..."
                    disabled={loading}
                  />
                </div>

                {error && (
                  <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                  disabled={loading}
                >
                  {loading ? "Adding..." : "Add Appointment"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {appointments.length > 0 ? (
          <div className="space-y-3">
            {appointments.map((apt) => {
              const aptDate = new Date(apt.appointment_date);
              const typeLabel =
                APPOINTMENT_TYPES.find((t) => t.value === apt.appointment_type)
                  ?.label || apt.appointment_type;

              return (
                <div
                  key={apt.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    apt.completed
                      ? "border-green-200 bg-green-50"
                      : "border-purple-100 bg-purple-50 hover:border-purple-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">
                          {aptDate.toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <span className="text-gray-600">
                          {aptDate.toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      {typeLabel && (
                        <p className="text-sm font-medium text-purple-600">
                          {typeLabel}
                        </p>
                      )}
                      {apt.doctor_name && (
                        <p className="text-sm text-gray-600">{apt.doctor_name}</p>
                      )}
                      {apt.location && (
                        <p className="text-sm text-gray-500">{apt.location}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleComplete(apt.id, apt.completed)}
                        className={
                          apt.completed
                            ? "text-green-600 hover:text-green-700"
                            : "text-gray-400 hover:text-purple-600"
                        }
                      >
                        {apt.completed ? "✓ Done" : "Mark Done"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(apt.id)}
                        className="text-red-400 hover:text-red-600"
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📅</span>
            </div>
            <p className="text-gray-600 mb-2">No upcoming appointments</p>
            <p className="text-sm text-gray-500">
              Schedule your prenatal visits to stay on track
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
