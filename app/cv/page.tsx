import { redirect } from "next/navigation";

/* /cv yang ditebak orang asing diarahkan ke resume PDF yang sama
   dengan tombol Resume di About. */
export default function CvPage() {
  redirect("/assets/CV-Rafi%28English%29.pdf");
}
