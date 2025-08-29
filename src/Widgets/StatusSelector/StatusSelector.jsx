import React from "react";
import { Button } from "@mui/material";
import styles from "./StatusSelector.module.css";

const StatusSelector = ({ selectedStatus, onStatusSelect, showOnlyTitle = false }) => {
  const statuses = ["Sale", "Confirmation", "Damaged"];

  if (showOnlyTitle) {
    return (
      <div className={styles.status_section}>
        <h2 className={styles.status_title}>Application Status</h2>
      </div>
    );
  }

  return (
    <div className={styles.status_section}>
      <h2 className={styles.status_title}>Application Status</h2>
      <p className={styles.status_instruction}>Select Application Status</p>
      <div className={styles.status_options}>
        {statuses.map((status) => (
          <Button
            key={status}
            className={`${styles.status_btn} ${
              selectedStatus === status ? styles.active : ""
            }`}
            onClick={() => onStatusSelect(status)}
            sx={{
              borderRadius: "20px",
              padding: "6px 16px",
              textTransform: "none",
              fontSize: "14px",
              color: selectedStatus === status ? "#fff" : "#616161",
              backgroundColor: selectedStatus === status ? "#3425FF" : "transparent",
            }}
          >
            {status}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default StatusSelector;
