"use client";

import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import ProfileContent from "./ProfileContent";
import styles from "./ProfileMenu.module.css";

export default function ProfileBottomSheet({ id, onClose, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { dialog.close(); document.body.style.overflow = previous; };
  }, []);
  function close() { ref.current?.close(); onClose(); }
  return <dialog id={id} ref={ref} aria-labelledby={`${id}-title`} className={styles.sheet}
    onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className={styles.sheetBody}>
      <div className="mb-3 flex items-center justify-between">
        <h2 id={`${id}-title`} className="text-lg font-semibold">حساب من</h2>
        <button type="button" autoFocus aria-label="بستن منوی حساب" onClick={close} className="grid size-11 place-items-center rounded-lg hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-border-focus"><FiX size={22} aria-hidden="true" /></button>
      </div>
      <ProfileContent {...props} />
    </div>
  </dialog>;
}
