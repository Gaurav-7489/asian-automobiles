"use client";

import { useEffect, useState } from "react";
import { findService } from "@/lib/service-catalog";

/** Echoes which service the visitor came from. Only catalogue ids are ever displayed. */
export function ServiceContext() {
  const [title, setTitle] = useState<string>();
  useEffect(() => { setTitle(findService(new URLSearchParams(location.search).get("service"))?.title); }, []);
  if (!title) return null;
  return <p className="context-note shell" role="status">Asking about <b>{title}</b>? Mention it when you call.</p>;
}
