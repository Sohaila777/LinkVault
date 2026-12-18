import * as Yup from "yup";
export const bookmarkSchema = Yup.object({
  url: Yup.string().url("Enter a valid URL").required("URL is required"),
  title: Yup.string().trim().required("Title is required"),
  description: Yup.string(),
  image: Yup.string().url("Enter a valid image URL"),
  collection: Yup.string(),
  notes: Yup.string(),
});
