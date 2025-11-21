export interface CaseFormData {
  location: string;
  startingEra: string;
  language: 'English' | 'Indonesian';
  catalyst: string;
}

export interface GenerationState {
  isLoading: boolean;
  story: string | null;
  error: string | null;
}

export const EXAMPLE_CASE: CaseFormData = {
  location: "There’s a farmhouse still standing in the hills of eastern Kentucky",
  startingEra: "Late 1800s",
  language: "English",
  catalyst: "A charismatic leader convinced them the apocalypse had already happened in 1812, and the outside world was Purgatory."
};