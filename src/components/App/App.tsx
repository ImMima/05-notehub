import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import css from "./App.module.css";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import SearchBox from "../SearchBox/SearchBox";

import { fetchNotes } from "../../services/noteService";
import { useDebouncedCallback } from "use-debounce";
import type { FetchNotesResponse } from "../../services/noteService";

function App() {
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = useDebouncedCallback((event: string) => {
    setSearch(event);
    setPage(1);
  }, 500);

  const { data } = useQuery<FetchNotesResponse>({
    queryKey: ["notes", page, search],
    queryFn: () => fetchNotes(page, search),
    placeholderData: keepPreviousData,
  });
  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={handleSearch} />
        {data && data.totalPages > 1 && (
          <Pagination
            currentPage={page}
            pageCount={data.totalPages}
            onPageChange={setPage}
          />
        )}
        <button className={css.button} onClick={() => setModal(true)}>
          Create Note +
        </button>
      </header>
      {data && data.notes.length > 0 && <NoteList notes={data.notes} />}
      {modal && (
        <Modal onClose={() => setModal(false)}>
          {<NoteForm onClose={() => setModal(false)} />}
        </Modal>
      )}
    </div>
  );
}

export default App;
