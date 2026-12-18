export default function ModalInput({
  label,
  error,
  required,
  children,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-card text-[#314158] dark:text-[#90A1B9] leading-4 font-semibold">
        {label}
        {required && <span className="text-[#EC003F]">*</span>}
      </label>
      <div className="flex items-center gap-2 w-full">
        <input
          className="flex-1 h-9 min-w-0 border border-border dark:border-[#1D293D] rounded-lg bg-white dark:text-[#62748E] dark:bg-[#0F172B] p-2 text-[14px]"
          required={required}
          {...props}
        />
        {children}
      </div>
      {error && <p className="text-[#EC003F] text-card leading-4">{error}</p>}
    </div>
  );
}
