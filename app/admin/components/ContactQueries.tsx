"use client";

import { useEffect, useMemo, useState } from "react";
import "./ContactQueries.css";
type ContactItem = {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;

  // ✅ ADD THIS
  attachments?: string[];
};
const PAGE_SIZE = 10;

export default function ContactQueries() {
  const [data, setData] = useState<ContactItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  // 📅 DATE FILTER STATES
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchQueries = async () => {
      try {
        const res = await fetch("/api/contact");
        const result = await res.json();

        if (result.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error("Error fetching queries:", error);
      }

      setLoading(false);
    };

    fetchQueries();
  }, []);

  // 🔍 FILTER + DATE FILTER
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch =
        `${item.name} ${item.email} ${item.message}`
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
          placeholder="Search..."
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
    <th>Name</th><th>Email</th><th>Attachments</th><th>Message</th><th>Date</th>
  </tr>
</thead>

            <tbody>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ textAlign: "center" }}>
                    No queries found
                  </td>
                </tr>
              ) : (
                paginatedData.map((item) => (
                  <tr key={item._id}>
  <td>{item.name}</td>
  <td>{item.email}</td>

  {/* ✅ ATTACHMENTS COLUMN */}
  <td>
    {item.attachments?.length ? (
      item.attachments.map((url, i) => (
        <span key={i}>
          <a href={url} target="_blank" rel="noreferrer">
            File {i + 1}
          </a>
          {i !== (item.attachments?.length ?? 0) - 1 && ", "}
        </span>
      ))
    ) : (
      "No files"
    )}
  </td>

  <td>{item.message}</td>

  <td>
    {new Date(item.createdAt).toLocaleDateString()}
  </td>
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