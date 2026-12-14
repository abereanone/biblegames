import type { APIRoute, GetStaticPaths } from "astro";
import { getBibleData } from "@/lib/bible/data";
import { buildBibleWordleData } from "@/lib/games/bibleWordle";

// One file per book: that book's verse texts in reading order, nothing else. The
// Wordle page carries only the book/chapter/verse numbers and loads the one book
// its puzzle needs, instead of all ~31,000 verses inline on every visit.
export const getStaticPaths: GetStaticPaths = async () => {
  const { books, verses } = buildBibleWordleData(await getBibleData());
  return books.map((book) => ({
    params: { book: book.code },
    props: { texts: verses.filter((verse) => verse.bookCode === book.code).map((verse) => verse.text) },
  }));
};

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props.texts), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
