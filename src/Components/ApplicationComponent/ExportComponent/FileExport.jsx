import React, { useState } from "react";
import styles from "./FileExport.module.css";

const FileExport = ({ onExport }) => {
  const [selectedType, setSelectedType] = useState("PDF");

  const fileTypes = ["PDF", ".xls", "doc"];

  const handleSelect = (type) => {
    setSelectedType(type);
    if (onExport) {
      onExport(type);
    }
  };

  return (
    <div className={styles.File_Export_export_container}>
      <div className={styles.File_Export_file_type_wrapper}>
        <span className={styles.File_Export_file_type_label}>File Type</span>
        <div className={styles.File_Export_file_type_options}>
          {fileTypes.map((type) => (
            <button
              key={type}
              className={`${styles.File_Export_file_type_btn} ${
                selectedType === type ? styles.File_Export_active : ""
              }`}
              onClick={() => handleSelect(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FileExport;