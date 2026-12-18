export default function ModalTextarea({ label, error, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-card font-semibold text-[#314158] dark:text-[#90A1B9] leading-4">
        {label}
      </label>
      <textarea
        className="w-full border border-border dark:border-[#1D293D] text-[#314158] dark:text-[#62748E] rounded-lg bg-white dark:bg-[#0F172B] p-2 text-[14px] resize-none"
        rows={3}
        {...props}
      />
      {error && <p className="text-[#EC003F] text-card leading-4">{error}</p>}
    </div>
  );
}
