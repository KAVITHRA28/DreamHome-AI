"use client";

import React, { useState } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { useAuth } from "@/context/AuthContext";
import {
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  Edit2,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Calendar,
  Building,
} from "lucide-react";

function ProfileContent() {
  const { user, updateProfile, changePassword } = useAuth();

  // Profile Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [mobile, setMobile] = useState(user?.mobile || "");
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  // Password Change State
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const getInitials = (userName?: string) => {
    if (!userName) return "DH";
    return userName
      .split(" ")
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSuccess(null);

    if (!name.trim() || name.trim().length < 2) {
      setProfileError("Name must be at least 2 characters.");
      return;
    }

    setProfileLoading(true);
    try {
      const res = await updateProfile({
        name: name.trim(),
        mobile: mobile.trim() || undefined,
      });

      if (res.success) {
        setProfileSuccess("Profile updated successfully!");
        setIsEditing(false);
      } else {
        setProfileError(res.error || "Failed to update profile.");
      }
    } catch {
      setProfileError("An error occurred while saving profile.");
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(null);

    if (!oldPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await changePassword(oldPassword, newPassword);
      if (res.success) {
        setPasswordSuccess("Password changed successfully! Keep it safe.");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setPasswordError(res.error || "Failed to change password.");
      }
    } catch {
      setPasswordError("An unexpected error occurred.");
    } finally {
      setPasswordLoading(false);
    }
  };

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "November 2026";

  return (
    <div className="min-h-screen bg-[#111318] text-white">
      <DashboardNav />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* Page Title */}
        <div className="pb-6 border-b border-[#242e3f] mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            User Profile & Security
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your personal credentials, contact numbers, and security settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Profile Card & Details (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* User Profile Card */}
            <div className="bg-[#161c26] border border-[#242e3f] rounded-2xl p-6 sm:p-8 shadow-xl">
              
              {/* Avatar Header */}
              <div className="flex items-start justify-between pb-6 border-b border-[#242e3f]">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-blue-600/30 border border-blue-400/30">
                    {getInitials(user?.name)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {user?.name || "DreamHome User"}
                    </h2>
                    <span className="inline-block mt-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#2563EB]/15 text-blue-300 border border-[#2563EB]/30 capitalize">
                      {user?.role || "Homeowner"} Account
                    </span>
                  </div>
                </div>

                {!isEditing && (
                  <button
                    onClick={() => {
                      setName(user?.name || "");
                      setMobile(user?.mobile || "");
                      setIsEditing(true);
                      setProfileSuccess(null);
                      setProfileError(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#1e293b] hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>

              {/* Feedback Alerts */}
              {profileSuccess && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{profileSuccess}</span>
                </div>
              )}

              {profileError && (
                <div className="mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{profileError}</span>
                </div>
              )}

              {/* View Mode or Edit Mode */}
              {!isEditing ? (
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111620] border border-[#1e2736]">
                    <User className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Full Name</div>
                      <div className="text-sm font-semibold text-white">{user?.name}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111620] border border-[#1e2736]">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Email Address</div>
                      <div className="text-sm font-semibold text-white">{user?.email}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111620] border border-[#1e2736]">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Mobile Phone</div>
                      <div className="text-sm font-semibold text-white">
                        {user?.mobile || "Not specified (add for WhatsApp dossier delivery)"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111620] border border-[#1e2736]">
                    <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">Member Since</div>
                      <div className="text-sm font-semibold text-white">{memberSince}</div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Edit Profile Form */
                <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] rounded-xl text-white text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-slate-500 lowercase">(Primary login identity)</span>
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user?.email || ""}
                      className="w-full px-3.5 py-2.5 bg-[#12161e] border border-[#202735] text-slate-400 rounded-xl text-sm outline-none cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 98450 12345"
                      className="w-full px-3.5 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] rounded-xl text-white text-sm outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="py-2 px-4 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={profileLoading}
                      className="py-2 px-5 rounded-xl text-xs font-bold text-white bg-[#2563EB] hover:bg-blue-600 shadow-md shadow-blue-600/25 transition-all disabled:opacity-50"
                    >
                      {profileLoading ? "Saving Changes..." : "Save Profile"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Change Password & Security (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#161c26] border border-[#242e3f] rounded-2xl p-6 sm:p-8 shadow-xl">
              
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#242e3f]">
                <div className="p-2.5 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Change Password</h3>
                  <p className="text-[11px] text-slate-400">Update your account access passphrase.</p>
                </div>
              </div>

              {passwordSuccess && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{passwordSuccess}</span>
                </div>
              )}

              {passwordError && (
                <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full px-3.5 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] rounded-xl text-white text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full px-3.5 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] rounded-xl text-white text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-3.5 py-2.5 bg-[#181c24] border border-[#28303f] focus:border-[#2563EB] rounded-xl text-white text-sm outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#2563EB] hover:bg-blue-600 shadow-md shadow-blue-600/25 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {passwordLoading ? "Updating Password..." : "Update Password"}
                </button>
              </form>
            </div>

            {/* Security Badge */}
            <div className="p-4 rounded-2xl bg-[#161c26]/60 border border-[#242e3f] flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="text-xs text-slate-400">
                All passwords are encrypted with salted PBKDF2 hashing. Your private data is never shared.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  );
}

