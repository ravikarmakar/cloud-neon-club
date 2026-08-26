"use client";

import { useState, useCallback } from "react";
import { UserDirectoryRecord, FacultyAction } from "../types";

export function useSuperAdminDirectories(isSuperAdmin: boolean) {
  const [facultyList, setFacultyList] = useState<UserDirectoryRecord[]>([]);
  const [studentList, setStudentList] = useState<UserDirectoryRecord[]>([]);
  const [loadingDirectory, setLoadingDirectory] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const fetchUserDirectories = useCallback(async () => {
    if (!isSuperAdmin) return;
    setLoadingDirectory(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (data.facultyList) setFacultyList(data.facultyList);
      if (data.studentList) setStudentList(data.studentList);
    } catch (err) {
      console.error("Failed to fetch user directory", err);
    } finally {
      setLoadingDirectory(false);
    }
  }, [isSuperAdmin]);

  const handleFacultyAction = async (userId: string, action: FacultyAction) => {
    setActionMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action }),
      });
      const data = await res.json();
      if (data.success) {
        setActionMsg(data.message);
        await fetchUserDirectories();
      }
    } catch (err: any) {
      setActionMsg(err.message || "Failed to process faculty action.");
    }
  };

  const pendingFacultyCount = facultyList.filter((f) => f.isApproved === false).length;

  return {
    facultyList,
    studentList,
    loadingDirectory,
    actionMsg,
    setActionMsg,
    pendingFacultyCount,
    fetchUserDirectories,
    handleFacultyAction,
  };
}
