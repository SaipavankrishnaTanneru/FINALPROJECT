import React from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import styles from "./ApplicationStatusDataTable.module.css";

const ApplicationStatusDataTable = ({
  columns,
  data,
  onUpdate,
  onSelectRow,
  pageIndex,
  setPageIndex,
  pageSize,
  totalData,
}) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const isIndeterminate =
    table.getRowModel().rows.some((r) => r.original.isSelected) &&
    !table.getRowModel().rows.every((r) => r.original.isSelected);

  return (
    <div className={styles.ApplicationStatusDataTable_wrapper}>
      <div className={styles.ApplicationStatusDataTable_container}>
        <table className={styles.ApplicationStatusDataTable_table}>
          <thead>
            <tr>
              <th className={styles.ApplicationStatusDataTable_checkbox_header}>
                <input
                  type="checkbox"
                  className={`${styles.ApplicationStatusDataTable_checkbox} ${
                    isIndeterminate
                      ? styles.ApplicationStatusDataTable_checkbox_indeterminate
                      : ""
                  }`}
                  checked={table
                    .getRowModel()
                    .rows.every((r) => r.original.isSelected)}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    table.getRowModel().rows.forEach((row) =>
                      onSelectRow(row.original, checked)
                    );
                  }}
                />
              </th>

              {table.getHeaderGroups().map((headerGroup) =>
                headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={styles.ApplicationStatusDataTable_header}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))
              )}
              <th className={styles.ApplicationStatusDataTable_header_empty}></th>
            </tr>
          </thead>
          <tbody className={styles.ApplicationStatusDataTable_body}>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className={styles.ApplicationStatusDataTable_row}>
                <td className={styles.ApplicationStatusDataTable_checkbox_cell}>
                  <input
                    type="checkbox"
                    className={styles.ApplicationStatusDataTable_checkbox}
                    checked={row.original.isSelected || false}
                    onChange={(e) =>
                      onSelectRow(row.original, e.target.checked)
                    }
                  />
                </td>

                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={styles.ApplicationStatusDataTable_cell}
                  >
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
                <td className={styles.ApplicationStatusDataTable_cell}>
                  {row.original.status !== "Damaged" &&
                    row.original.status !== "Confirmed" && (
                      <button
                        className={styles.ApplicationStatusDataTable_update_btn}
                      >
                        Update
                      </button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className={styles.ApplicationStatusDataTable_pagination}>
        <span className={styles.ApplicationStatusDataTable_pagination_left}>
          Showing{" "}
          <span className={styles.ApplicationStatusDataTable_pagination_highlight}>
            {pageIndex * pageSize + 1} to{" "}
            {Math.min((pageIndex + 1) * pageSize, totalData)}
          </span>{" "}
          of{" "}
          <span className={styles.ApplicationStatusDataTable_pagination_highlight}>
            {totalData}
          </span>{" "}
          Entries
        </span>

        <div className={styles.ApplicationStatusDataTable_pagination_right}>
          <span className={styles.ApplicationStatusDataTable_pagination_info}>
            {pageIndex + 1} - {Math.ceil(totalData / pageSize)} of{" "}
            {Math.ceil(totalData / pageSize)}
          </span>

          <div className={styles.ApplicationStatusDataTable_pagination_buttons}>
            <button
              className={`${styles.ApplicationStatusDataTable_pagination_prev} ${
                pageIndex === 0
                  ? styles.ApplicationStatusDataTable_pagination_disabled
                  : ""
              }`}
              onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
              disabled={pageIndex === 0}
            >
              Prev
            </button>

            <button
              className={`${styles.ApplicationStatusDataTable_pagination_next} ${
                (pageIndex + 1) * pageSize >= totalData
                  ? styles.ApplicationStatusDataTable_pagination_disabled
                  : ""
              }`}
              onClick={() =>
                setPageIndex((prev) =>
                  (prev + 1) * pageSize < totalData ? prev + 1 : prev
                )
              }
              disabled={(pageIndex + 1) * pageSize >= totalData}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationStatusDataTable;
