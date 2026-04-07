import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { CheckCircle2, XCircle, FileCheck2, FileClock, Loader } from "lucide-react";
import Navbar from "./navbar";
import { useAuth } from "@/context/AuthContext";
import venuesApi, { CreateVenuePayload } from "@/api/venues";

type VenueRequest = {
  id: string;
  venueId?: string;
  name: string;
  ownerName: string;
  ownerEmail: string;
  city: string;
  address: string;
  minCapacity?: number;
  maxCapacity?: number;
  basePrice?: number;
  venueTypes?: string[];
  amenities?: string[];
  cateringOptions?: string[];
  paymentOptions?: string[];
  publishStatus: "PENDING" | "APPROVED" | "REJECTED" | "DRAFT" | "PUBLISHED";
  submittedAt: string;
};

const seedRequests: VenueRequest[] = [
  {
    id: "VR-1023",
    name: "Aurora Glass Pavilion",
    ownerName: "Neha Rao",
    ownerEmail: "neha.rao@example.com",
    city: "Bengaluru",
    address: "12, Residency Rd",
    minCapacity: 80,
    maxCapacity: 260,
    basePrice: 180000,
    venueTypes: ["Banquet Hall", "Outdoor Lawn"],
    amenities: ["Parking", "Wi-Fi", "Generator"],
    cateringOptions: ["Premium Catering", "Full Event Catering"],
    paymentOptions: ["Partial payment", "Pay at venue"],
    publishStatus: "PENDING",
    submittedAt: "2026-03-10",
  },
  {
    id: "VR-1024",
    name: "Marigold Courtyard",
    ownerName: "Aakash Singh",
    ownerEmail: "aakash.singh@example.com",
    city: "Pune",
    address: "88, Kalyani Nagar",
    minCapacity: 120,
    maxCapacity: 420,
    basePrice: 240000,
    venueTypes: ["Resort", "Outdoor Lawn"],
    amenities: ["Pool", "Parking", "Wi-Fi"],
    cateringOptions: ["Full Event Catering"],
    paymentOptions: ["No prepayment", "Partial payment"],
    publishStatus: "DRAFT",
    submittedAt: "2026-03-09",
  },
  {
    id: "VR-1025",
    name: "The Copper Studio",
    ownerName: "Riya Desai",
    ownerEmail: "riya.desai@example.com",
    city: "Mumbai",
    address: "55, Bandra West",
    minCapacity: 40,
    maxCapacity: 140,
    basePrice: 120000,
    venueTypes: ["Studio"],
    amenities: ["Air conditioning", "Wi-Fi"],
    cateringOptions: ["Self-catering"],
    paymentOptions: ["Pay at venue"],
    publishStatus: "REJECTED",
    submittedAt: "2026-03-08",
  },
];

const statusStyles: Record<VenueRequest["publishStatus"], string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  APPROVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  REJECTED: "bg-rose-50 text-rose-700 border-rose-200",
  DRAFT: "bg-slate-50 text-slate-700 border-slate-200",
  PUBLISHED: "bg-indigo-50 text-indigo-700 border-indigo-200",
};

const AdminVenueRequests = () => {
  const { user, loading } = useAuth();
  const [requests, setRequests] = useState<VenueRequest[]>([]);
  const [filter, setFilter] = useState<"ALL" | VenueRequest["publishStatus"]>("ALL");
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const persistRequests = (next: VenueRequest[]) => {
    setRequests(next);
    try {
      localStorage.setItem("venueRequests", JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleApproveVenue = async (request: VenueRequest) => {
    setProcessingId(request.id);
    setToastMessage(null);

    try {
      if (request.venueId) {
        // Prefer updating the existing pending venue in DB.
        await venuesApi.updateVenue(request.venueId, {
          publishStatus: "PUBLISHED",
          approvalStatus: "APPROVED",
          isPublished: true,
          published: true,
        });
      } else {
        // Backward compatibility: if this request came from legacy local-only flow,
        // create the venue now (and publish it).
        const payload: CreateVenuePayload = {
          name: request.name,
          address: request.address,
          city: request.city,
          description: "",
          minCapacity: request.minCapacity || 1,
          maxCapacity: request.maxCapacity || 100,
          basePrice: request.basePrice || 0,
          publishStatus: "PUBLISHED",
          role: "OWNER",
          cateringOptions: request.cateringOptions || [],
          paymentOptions: request.paymentOptions || [],
          amenities: request.amenities || [],
          venueTypes: request.venueTypes || [],
          approvalStatus: "APPROVED",
          isPublished: true,
          published: true,
        };

        const createdVenue = await venuesApi.createVenue(payload);
        // Persist the created venue id for future actions
        persistRequests(
          requests.map((item) =>
            item.id === request.id ? { ...item, venueId: String(createdVenue.id) } : item
          )
        );
      }
      
      // Update request status
      persistRequests(
        requests.map((item) =>
          item.id === request.id ? { ...item, publishStatus: "PUBLISHED" } : item
        )
      );

      setToastMessage({
        type: "success",
        message: `✓ Venue "${request.name}" approved and published!`,
      });

      setTimeout(() => setToastMessage(null), 3000);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to approve venue";
      setToastMessage({
        type: "error",
        message: `✗ Error: ${errorMsg}`,
      });
      console.error("Error approving venue:", err);
    } finally {
      setProcessingId(null);
    }
  };

  const isAdmin = Boolean(
    user &&
      (user.isAdmin === true ||
        (typeof user.role === "string" && user.role.toLowerCase().includes("admin")))
  );

  const filteredRequests = useMemo(() => {
    if (filter === "ALL") return requests;
    return requests.filter((request) => request.publishStatus === filter);
  }, [filter, requests]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      // 1) Try to load from backend (preferred).
      try {
        const pending = await venuesApi.listVenues({ publishStatus: "PENDING" });
        if (!isMounted) return;

        const mapped: VenueRequest[] = pending.map((v) => ({
          id: `VENUE-${String(v.id)}`,
          venueId: String(v.id),
          name: v.name,
          ownerName: "",
          ownerEmail: "",
          city: v.city,
          address: v.address,
          minCapacity: v.minCapacity ?? v.min_capacity,
          maxCapacity: v.maxCapacity ?? v.max_capacity,
          basePrice: v.basePrice ?? v.base_price,
          venueTypes: v.venueTypes ?? [],
          amenities: v.amenities ?? [],
          cateringOptions: v.cateringOptions ?? [],
          paymentOptions: v.paymentOptions ?? [],
          publishStatus: "PENDING",
          submittedAt: v.createdAt ? String(v.createdAt).slice(0, 10) : new Date().toISOString().split("T")[0],
        }));

        // Keep seedRequests as UI demo, but put backend data first.
        setRequests([...mapped, ...seedRequests]);
        return;
      } catch (err) {
        // Fall back to localStorage + seeds
        console.warn("Falling back to local venueRequests", err);
      }

      // 2) Fallback: stored requests
      const stored = localStorage.getItem("venueRequests");
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as VenueRequest[];
          setRequests([...seedRequests, ...parsed]);
        } catch {
          setRequests(seedRequests);
        }
      } else {
        setRequests(seedRequests);
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-brand-bg" />;
  }

  if (!loading && !user) {
    return <Navigate to="/login" replace />;
  }

  if (!loading && user && !isAdmin) {
    return (
      <div className="min-h-screen bg-brand-bg">
        <Navbar />
        <main className="mx-auto max-w-4xl px-6 pt-28 pb-20">
          <div className="rounded-3xl border border-rose-100 bg-white p-10 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-400">Access denied</p>
            <h1 className="mt-4 text-3xl font-display text-brand-ink">Admin access required</h1>
            <p className="mt-3 text-sm text-gray-600">
              This page is only available to admins. If you think this is a mistake, please contact support.
            </p>
            <div className="mt-6 text-left text-xs text-gray-500">
              <div>
                <span className="font-semibold">Signed in as:</span> {user.userName} ({user.email})
              </div>
              <div>
                <span className="font-semibold">role:</span> {String(user.role)}
              </div>
              <div>
                <span className="font-semibold">isAdmin:</span> {String(user.isAdmin)}
              </div>
              <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 p-3">
                <p className="text-[11px] font-semibold text-slate-600">Debug (API user object)</p>
                <pre className="max-h-40 overflow-auto text-[10px] text-slate-500">
                  {JSON.stringify(user, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-28 pb-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-accent">
              Venue Requests
            </p>
            <h1 className="mt-3 text-3xl font-display text-brand-ink md:text-4xl">
              Review and publish owner submissions
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-gray-600">
              Verify venue information, approve listings, or keep them in draft while you request changes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["ALL", "PENDING", "APPROVED", "DRAFT", "PUBLISHED", "REJECTED"] as const).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${
                  filter === item
                    ? "border-brand-ink bg-brand-ink text-white"
                    : "border-gray-200 bg-white text-gray-500 hover:border-brand-accent hover:text-brand-accent"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {toastMessage && (
          <div
            className={`mt-6 rounded-2xl px-6 py-4 text-sm font-semibold flex items-center gap-3 ${
              toastMessage.type === "success"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-rose-50 text-rose-700 border border-rose-200"
            }`}
          >
            {toastMessage.type === "success" ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <XCircle className="h-5 w-5" />
            )}
            {toastMessage.message}
          </div>
        )}

        <div className="mt-10 grid gap-6">
          {filteredRequests.map((request) => (
            <article
              key={request.id}
              className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-[0_12px_40px_-30px_rgba(15,23,42,0.3)]"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-lg font-bold text-brand-ink">{request.name}</span>
                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${statusStyles[request.publishStatus]}`}
                    >
                      {request.publishStatus}
                    </span>
                    <span className="text-xs text-gray-400">Submitted {request.submittedAt}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-brand-ink">{request.ownerName}</span> · {request.ownerEmail}
                  </div>
                  <div className="text-sm text-gray-500">
                    {request.address}, {request.city}
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                    <span>Capacity: {request.minCapacity} - {request.maxCapacity}</span>
                    <span>Base price: ₹{request.basePrice?.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] text-gray-500">
                    {request.venueTypes?.map((type) => (
                      <span key={type} className="rounded-full border border-gray-200 px-3 py-1">
                        {type}
                      </span>
                    ))}
                    {request.amenities?.map((amenity) => (
                      <span key={amenity} className="rounded-full border border-gray-100 bg-gray-50 px-3 py-1">
                        {amenity}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] text-gray-500">
                    {request.cateringOptions?.map((option) => (
                      <span key={option} className="rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-amber-700">
                        {option}
                      </span>
                    ))}
                    {request.paymentOptions?.map((option) => (
                      <span key={option} className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-indigo-700">
                        {option}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 lg:min-w-[220px]">
                  <button
                    onClick={() => handleApproveVenue(request)}
                    disabled={processingId === request.id}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-brand-ink px-4 py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-brand-accent transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processingId === request.id ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin" />
                        Publishing...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> Publish
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleApproveVenue(request)}
                    disabled={processingId === request.id || request.publishStatus === "PUBLISHED"}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-emerald-700 hover:border-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processingId === request.id ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin" />
                        Approving...
                      </>
                    ) : (
                      <>
                        <FileCheck2 className="h-4 w-4" /> Approve
                      </>
                    )}
                  </button>
                  <button
                    onClick={() =>
                      persistRequests(
                        requests.map((item) =>
                          item.id === request.id ? { ...item, publishStatus: "DRAFT" } : item
                        )
                      )
                    }
                    className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-slate-600 hover:border-slate-300"
                  >
                    <FileClock className="h-4 w-4" /> Move to draft
                  </button>
                  <button
                    onClick={() =>
                      persistRequests(
                        requests.map((item) =>
                          item.id === request.id ? { ...item, publishStatus: "REJECTED" } : item
                        )
                      )
                    }
                    className="flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-rose-600 hover:border-rose-300"
                  >
                    <XCircle className="h-4 w-4" /> Reject
                  </button>
                </div>
              </div>
            </article>
          ))}

          {filteredRequests.length === 0 && (
            <div className="rounded-[2rem] border border-dashed border-gray-200 bg-white px-8 py-16 text-center text-sm text-gray-500">
              No venue requests match this filter.
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminVenueRequests;
