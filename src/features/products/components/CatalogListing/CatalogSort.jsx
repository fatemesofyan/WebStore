"use client";

function submitSort(event) {
  const form = event.currentTarget.form;
  if (!form) return;
  if (typeof form.requestSubmit === "function") form.requestSubmit();
  else form.submit();
}

export default function CatalogSort({ action, params, value, options }) {
  return (
    <form action={action} method="get" className="flex flex-wrap items-center gap-2">
      {Object.entries(params).filter(([key]) => key !== "sort").map(([key, entry]) => (
        <input key={key} type="hidden" name={key} value={entry} />
      ))}
      <label htmlFor="catalog-sort" className="text-sm font-medium">مرتب‌سازی:</label>
      <select
        key={value}
        id="catalog-sort"
        name="sort"
        defaultValue={value}
        onChange={submitSort}
        className="min-h-11 rounded-lg border border-border-default bg-surface-card px-3 text-sm focus-visible:outline-2 focus-visible:outline-border-focus"
      >
        {options.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
      <noscript><button type="submit">اعمال مرتب‌سازی</button></noscript>
    </form>
  );
}
