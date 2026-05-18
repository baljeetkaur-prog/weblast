"use client";

import { useEffect, useMemo, useState } from "react";

type CallbackItem = {
  _id: string;
  name: string;
  phone: string;
  service: string;
  createdAt: string;
};

const PAGE_SIZE = 10;

export default function CallbackRequests() {
  const [data, setData] = useState<CallbackItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchCallbacks = async () => {
      try {
        const res = await fetch("/api/callback");
        const result = await res.json();

        if (result.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error("Error fetching callbacks:", error);
      }

      setLoading(false);
    };

    fetchCallbacks();
  }, []);

  // 🔍 FILTER LOGIC
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch =
        `${item.name} ${item.phone} ${item.service}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const itemDate = new Date(item.createdAt).getTime();

      const from = fromDate ? new Date(fromDate).getTime() : null;
      const to = toDate ? new Date(toDate).getTime() : null;

      const matchesDate =
        (!from || itemDate >= from) && (!to || itemDate <= to);

      return matchesSearch && matchesDate;
    });
  }, [data, search, fromDate, toDate]);

  // 📄 PAGINATION
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredData.slice(start, start + PAGE_SIZE);
  }, [filteredData, currentPage]);

  return (
    <div className="admindash-table-wrapper">

      {/* 🔍 FILTER BAR */}
      <div className="admindash-filter-bar">

        <input
          type="text"
          placeholder="Search name, phone, service..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <input
          type="date"
          value={fromDate}
          onChange={(e) => {
            setFromDate(e.target.value);
            setCurrentPage(1);
          }}
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => {
            setToDate(e.target.value);
            setCurrentPage(1);
          }}
        />

        <button
          onClick={() => {
            setSearch("");
            setFromDate("");
            setToDate("");
            setCurrentPage(1);
          }}
        >
          Reset
        </button>

      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className="admindash-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Service</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ textAlign: "center" }}>
                    No callback requests found
                  </td>
                </tr>
              ) : (
                paginatedData.map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.service}</td>
                    <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* 📄 PAGINATION */}
          {totalPages > 1 && (
            <div className="admindash-pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                Prev
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}