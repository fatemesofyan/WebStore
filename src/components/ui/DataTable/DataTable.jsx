const alignmentClasses = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};

export default function DataTable({
  title,
  description,
  columns = [],
  data = [],
  rowKey = "id",
  loading = false,
  emptyMessage = "اطلاعاتی برای نمایش وجود ندارد.",
  headerAction,
  renderActions,
  actionsTitle = "عملیات",
  className = "",
}) {
  const columnCount = columns.length + (renderActions ? 1 : 0);

  const getRowKey = (row, index) => {
    return typeof rowKey === "function"
      ? rowKey(row, index)
      : row?.[rowKey] ?? index;
  };

  return (
    <section
      className={`
        overflow-hidden
        rounded-2xl
        border border-border-default
        bg-surface-elevated
        ${className}
      `}
    >
      {/* =====================================
          TABLE HEADER
      ===================================== */}

      {(title || description || headerAction) && (
        <div
          className="
            flex flex-col gap-3
            border-b border-border-default
            px-4 py-4
            sm:flex-row sm:items-center sm:justify-between
            sm:px-5
          "
        >
          <div>
            {title && (
              <h2 className="text-base font-semibold text-text-primary">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-1 text-xs text-text-muted">
                {description}
              </p>
            )}
          </div>

          {headerAction && (
            <div className="shrink-0">
              {headerAction}
            </div>
          )}
        </div>
      )}

      {/* =====================================
          TABLE CONTENT
      ===================================== */}

      <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">

        <table
          dir="rtl"
          className="w-full min-w-[680px] text-sm"
        >

          {/* TABLE HEAD */}

          <thead className="bg-surface-section">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`
                    whitespace-nowrap
                    px-4 py-3.5
                    font-semibold
                    text-text-secondary
                    ${alignmentClasses[column.align] || "text-start"}
                    ${column.headerClassName || ""}
                  `}
                >
                  {column.title}
                </th>
              ))}

              {renderActions && (
                <th
                  scope="col"
                  className="whitespace-nowrap px-4 py-3.5 text-center font-semibold text-text-secondary"
                >
                  {actionsTitle}
                </th>
              )}
            </tr>
          </thead>

          {/* TABLE BODY */}

          <tbody className="divide-y divide-border-default">

            {/* LOADING */}

            {loading &&
              Array.from({ length: 5 }).map((_, rowIndex) => (
                <tr key={`loading-${rowIndex}`}>
                  {Array.from({
                    length: columnCount,
                  }).map((_, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-4"
                    >
                      <div className="h-4 w-3/4 animate-pulse rounded bg-surface-section" />
                    </td>
                  ))}
                </tr>
              ))}

            {/* EMPTY STATE */}

            {!loading && data.length === 0 && (
              <tr>
                <td
                  colSpan={Math.max(columnCount, 1)}
                  className="
                    px-4 py-12
                    text-center
                    text-sm text-text-muted
                  "
                >
                  {emptyMessage}
                </td>
              </tr>
            )}

            {/* DATA ROWS */}

            {!loading &&
              data.map((row, rowIndex) => (
                <tr
                  key={getRowKey(row, rowIndex)}
                  className="
                    transition-colors
                    hover:bg-surface-section/70
                  "
                >
                  {columns.map((column) => {
                    const value = row[column.key];

                    return (
                      <td
                        key={column.key}
                        className={`
                          whitespace-nowrap
                          px-4 py-3.5
                          text-text-secondary
                          ${alignmentClasses[column.align] || "text-start"}
                          ${column.className || ""}
                        `}
                      >
                        {column.render
                          ? column.render(value, row, rowIndex)
                          : value ?? "—"}
                      </td>
                    );
                  })}

                  {renderActions && (
                    <td className="whitespace-nowrap px-4 py-3.5 text-center">
                      {renderActions(row, rowIndex)}
                    </td>
                  )}
                </tr>
              ))}

          </tbody>
        </table>
      </div>
    </section>
  );
}