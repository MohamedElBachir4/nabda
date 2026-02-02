"use client";

import { useState } from "react";
import { User } from "@supabase/supabase-js";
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
import { updateProfile, exportUserData, deleteAccount } from "@/app/actions/profile";
import { signOut } from "@/app/actions/auth";

interface Profile {
  full_name: string | null;
  average_cycle_length: number;
  average_period_length: number;
}

interface ProfileSettingsProps {
  user: User;
  profile: Profile;
}

export default function ProfileSettings({ user, profile }: ProfileSettingsProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleUpdateProfile(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(false);

    const result = await updateProfile(formData);

    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }

    setLoading(false);
  }

  async function handleExportData() {
    setExporting(true);
    const result = await exportUserData();

    if (result.data) {
      // Create and download JSON file
      const blob = new Blob([JSON.stringify(result.data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nabda-export-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    setExporting(false);
  }

  async function handleDeleteAccount() {
    if (
      !confirm(
        "Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently deleted."
      )
    ) {
      return;
    }

    if (
      !confirm(
        "This is your final warning. All your health data, pregnancy tracking, and insights will be permanently deleted. Continue?"
      )
    ) {
      return;
    }

    setDeleting(true);
    await deleteAccount();
    await signOut();
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Profile Information */}
      <Card className="border-2 border-gray-100">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Profile Information</CardTitle>
          <CardDescription>Update your personal details</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleUpdateProfile} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={user.email || ""}
                disabled
                className="bg-gray-50"
              />
              <p className="text-xs text-gray-500">
                Email cannot be changed
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                name="full_name"
                type="text"
                defaultValue={profile.full_name || ""}
                placeholder="Your name"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 text-sm text-green-600 bg-green-50 rounded-md">
                Profile updated successfully!
              </div>
            )}

            <Button
              type="submit"
              className="bg-pink-600 hover:bg-pink-700 text-white"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Cycle Settings */}
      <Card className="border-2 border-gray-100">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Cycle Settings</CardTitle>
          <CardDescription>Set your average cycle parameters</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleUpdateProfile} className="space-y-4">
            <input type="hidden" name="full_name" value={profile.full_name || ""} />

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="average_cycle_length">Average Cycle Length</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="average_cycle_length"
                    name="average_cycle_length"
                    type="number"
                    min="21"
                    max="45"
                    defaultValue={profile.average_cycle_length}
                    disabled={loading}
                  />
                  <span className="text-gray-500">days</span>
                </div>
                <p className="text-xs text-gray-500">
                  Typical range: 21-35 days
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="average_period_length">Average Period Length</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="average_period_length"
                    name="average_period_length"
                    type="number"
                    min="2"
                    max="10"
                    defaultValue={profile.average_period_length}
                    disabled={loading}
                  />
                  <span className="text-gray-500">days</span>
                </div>
                <p className="text-xs text-gray-500">
                  Typical range: 3-7 days
                </p>
              </div>
            </div>

            <Button
              type="submit"
              className="bg-pink-600 hover:bg-pink-700 text-white"
              disabled={loading}
            >
              {loading ? "Saving..." : "Update Cycle Settings"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card className="border-2 border-gray-100">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">Data Management</CardTitle>
          <CardDescription>Export or delete your data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Export Your Data</h4>
            <p className="text-sm text-blue-800 mb-3">
              Download all your health data, cycle history, and pregnancy tracking
              information as a JSON file.
            </p>
            <Button
              onClick={handleExportData}
              variant="outline"
              className="border-blue-300 text-blue-700 hover:bg-blue-100"
              disabled={exporting}
            >
              {exporting ? "Exporting..." : "Export Data"}
            </Button>
          </div>

          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h4 className="font-medium text-red-900 mb-2">Delete Account</h4>
            <p className="text-sm text-red-800 mb-3">
              Permanently delete your account and all associated data. This action
              cannot be undone.
            </p>
            <Button
              onClick={handleDeleteAccount}
              variant="outline"
              className="border-red-300 text-red-700 hover:bg-red-100"
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete Account"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Info */}
      <Card className="border-2 border-green-100 bg-green-50">
        <CardContent className="pt-6">
          <h4 className="font-semibold text-green-900 mb-2">Your Privacy Matters</h4>
          <ul className="text-sm text-green-800 space-y-1">
            <li>• All your health data is encrypted and stored securely</li>
            <li>• We never share your personal information with third parties</li>
            <li>• Row Level Security ensures only you can access your data</li>
            <li>• You can export or delete your data at any time</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
