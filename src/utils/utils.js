import { YOUTUBE_SUGGESTION_API } from "./constants";

export const fetchSuggestions = async (query) => {
  const res = await fetch(`${YOUTUBE_SUGGESTION_API}${query}`)
  const data = await res.json();
  return data[1];
}