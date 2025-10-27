import React from "react";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { theme } from "../utils/theme";

export const KYCFilters = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  filterOptions,
  totalCount,
}) => {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "20px",
        padding: "28px",
        boxShadow: theme.shadows.md,
        border: "1px solid rgba(0,0,0,0.06)",
        marginBottom: "32px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "12px",
            background: `linear-gradient(135deg, ${theme.colors.primary}15 0%, ${theme.colors.primary}05 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <SlidersHorizontal
            style={{
              height: "24px",
              width: "24px",
              color: theme.colors.primary,
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <h3
            style={{
              margin: 0,
              fontSize: "18px",
              fontWeight: "600",
              color: theme.colors.text.primary,
            }}
          >
            Search & Filter
          </h3>
          <p
            style={{
              margin: "2px 0 0 0",
              fontSize: "14px",
              color: theme.colors.text.secondary,
            }}
          >
            Refine your KYC applications view
          </p>
        </div>
        <div
          style={{
            background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
            color: "white",
            padding: "8px 16px",
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: "600",
            boxShadow: "0 4px 12px rgba(110, 118, 229, 0.3)",
          }}
        >
          {totalCount} Results
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          gap: "16px",
          alignItems: "end",
        }}
      >
        {/* Search Input */}
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "13px",
              fontWeight: "600",
              color: theme.colors.text.secondary,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Search
          </label>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Search
              style={{
                position: "absolute",
                left: "16px",
                height: "18px",
                width: "18px",
                color: theme.colors.text.tertiary,
              }}
            />
            <input
              type="text"
              placeholder="Search by name, email, phone, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 14px 14px 48px",
                border: `2px solid ${theme.colors.border}`,
                borderRadius: "12px",
                fontSize: "14px",
                fontWeight: "500",
                outline: "none",
                transition: "all 0.2s",
                backgroundColor: theme.colors.background.secondary,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.colors.primary;
                e.target.style.backgroundColor = "white";
                e.target.style.boxShadow = `0 0 0 4px ${theme.colors.primary}15`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = theme.colors.border;
                e.target.style.backgroundColor =
                  theme.colors.background.secondary;
                e.target.style.boxShadow = "none";
              }}
            />
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "13px",
              fontWeight: "600",
              color: theme.colors.text.secondary,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Status
          </label>
          <div style={{ position: "relative" }}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 40px 14px 16px",
                border: `2px solid ${theme.colors.border}`,
                borderRadius: "12px",
                fontSize: "14px",
                fontWeight: "500",
                outline: "none",
                backgroundColor: theme.colors.background.secondary,
                cursor: "pointer",
                appearance: "none",
                transition: "all 0.2s",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.colors.primary;
                e.target.style.backgroundColor = "white";
                e.target.style.boxShadow = `0 0 0 4px ${theme.colors.primary}15`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = theme.colors.border;
                e.target.style.backgroundColor =
                  theme.colors.background.secondary;
                e.target.style.boxShadow = "none";
              }}
            >
              <option value="All">All Status</option>
              {filterOptions.status?.map((status) => (
                <option key={status.name} value={status.name}>
                  {status.name}
                </option>
              ))}
            </select>
            <Filter
              style={{
                position: "absolute",
                right: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                height: "16px",
                width: "16px",
                color: theme.colors.text.tertiary,
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        {/* Priority Filter */}
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "13px",
              fontWeight: "600",
              color: theme.colors.text.secondary,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Priority
          </label>
          <div style={{ position: "relative" }}>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 40px 14px 16px",
                border: `2px solid ${theme.colors.border}`,
                borderRadius: "12px",
                fontSize: "14px",
                fontWeight: "500",
                outline: "none",
                backgroundColor: theme.colors.background.secondary,
                cursor: "pointer",
                appearance: "none",
                transition: "all 0.2s",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.colors.primary;
                e.target.style.backgroundColor = "white";
                e.target.style.boxShadow = `0 0 0 4px ${theme.colors.primary}15`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = theme.colors.border;
                e.target.style.backgroundColor =
                  theme.colors.background.secondary;
                e.target.style.boxShadow = "none";
              }}
            >
              <option value="All">All Priority</option>
              {filterOptions.priority?.map((priority) => (
                <option key={priority.name} value={priority.name}>
                  {priority.name}
                </option>
              ))}
            </select>
            <Filter
              style={{
                position: "absolute",
                right: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                height: "16px",
                width: "16px",
                color: theme.colors.text.tertiary,
                pointerEvents: "none",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
