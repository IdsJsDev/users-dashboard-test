"use client";

import { useEffect, useRef, useState } from "react";
import { useDebounce } from "@/hooks";
import type { DirectoryUrlStateUpdater } from "./use-directory-url-state";
import { SEARCH_DEBOUNCE_MS } from "@/config";

type UseDirectorySearchParams = {
  appliedSearch: string;
  replaceParams: DirectoryUrlStateUpdater;
};

export function useDirectorySearch({
  appliedSearch,
  replaceParams,
}: UseDirectorySearchParams) {
  const [searchDraft, setSearchDraft] = useState(appliedSearch);
  const previousAppliedSearchRef = useRef(appliedSearch);
  const normalizedAppliedSearch = appliedSearch.trim();
  const debouncedSearch = useDebounce(
    searchDraft.trim(),
    SEARCH_DEBOUNCE_MS,
  );

  useEffect(() => {
    const previousAppliedSearch = previousAppliedSearchRef.current;

    previousAppliedSearchRef.current = appliedSearch;
    // Sync the draft only when the URL changed outside the active input flow.
    setSearchDraft((currentSearch) =>
      currentSearch === previousAppliedSearch ? appliedSearch : currentSearch,
    );
  }, [appliedSearch]);

  useEffect(() => {
    if (debouncedSearch !== normalizedAppliedSearch) {
      replaceParams({
        page: 1,
        search: debouncedSearch,
      });
    }
  }, [debouncedSearch, normalizedAppliedSearch, replaceParams]);

  return {
    search: searchDraft,
    setSearch: setSearchDraft,
  };
}
