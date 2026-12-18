import { LuX, LuSparkles } from "react-icons/lu";
import { useFormik } from "formik";
import ModalInput from "../ModalInput";
import ModalTextarea from "../ModalTextarea";
import { bookmarkSchema } from "../../schemas/bookmarkSchema";
export default function AddBookmarkModal({ isOpen, onClose }) {
  const formik = useFormik({
    initialValues: {
      url: "",
      title: "",
      description: "",
      image: "",
      collection: "",
      notes: "",
    },
    validationSchema: bookmarkSchema,
    onSubmit: () => {
      alert("Bookmark Submitted");
    },
  });
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-1000 bg-black/50 border border-border flex items-center justify-center pt-4 pb-5">
      <div className="bg-white dark:bg-[#020618] rounded-2xl w-full max-w-[357.22px] lg:max-w-lg px-5 max-h-screen overflow-y-auto">
        <div className="flex items-center border-b border-[#F1F5F9] dark:border-[#1D293D] justify-between mb-5">
          <h2 className="text-[16px] text-[#0F172B] dark:text-[#F1F5F9] leading-6 font-semibold">
            Add Bookmark
          </h2>
          <button type="button" onClick={onClose} className="p-4 rounded-lg">
            <LuX className="text-text w-4 h-4" />
          </button>
        </div>
        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="flex flex-col gap-4 pb-5.5"
        >
          <ModalInput
            label="URL"
            type="url"
            required
            placeholder="https://example.com/article"
            {...formik.getFieldProps("url")}
            error={formik.touched.url && formik.errors.url}
          >
            <button
              type="button"
              className="border border-border dark:border-[#1D293D] dark:text-[#F1F5F9] bg-sidebar dark:bg-[#0F172B] flex items-center gap-1.5 rounded-lg shrink-0 whitespace-nowrap h-9 px-3 py-2 text-[#314158] text-card leading-4 font-semibold"
            >
              <LuSparkles className="w-4 h-4 shrink-0 text-[#FE9A00]" /> Fetch
              Preview
            </button>
          </ModalInput>
          <ModalInput
            label="Title"
            type="text"
            required
            placeholder="Page title"
            {...formik.getFieldProps("title")}
            error={formik.touched.url && formik.errors.url}
          ></ModalInput>
          <ModalTextarea
            label="Description"
            placeholder="Short summary..."
            {...formik.getFieldProps("description")}
          />
          <ModalInput
            label="Cover Image URL"
            type="url"
            placeholder="https://example.com/og-image.png"
            {...formik.getFieldProps("image")}
          />
          <ModalInput
            label="Collection"
            type="text"
            placeholder="No collection"
            {...formik.getFieldProps("collection")}
          />
          <ModalTextarea
            label="Notes"
            type="text"
            placeholder="Personal notes or key takeaways..."
            {...formik.getFieldProps("notes")}
          />
          <div className="flex items-center justify-end gap-2 mt-2 border-t pt-[16.75px] dark:border-[#1D293D] border-[#F1F5F9]">
            <button
              type="button"
              onClick={onClose}
              className="px-[15.75px] py-[7.75px] rounded-lg text-card leading-4 font-semibold text-[#45556C] dark:text-[#F1F5F9] bg-border"
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={isOpen}
              className="px-4 py-2 rounded-lg text-card leading-4 font-semibold text-white bg-[#0F172B] dark:text-[#0F172B] dark:bg-[#F1F5F9]"
            >
              Save Bookmark
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
